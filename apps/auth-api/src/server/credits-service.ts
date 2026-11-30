import { BILLING_CURRENCIES, BILLING_METADATA, type BillingCurrency } from "@whilo/contracts/billing";
import {
  CREDIT_METADATA,
  CREDIT_METADATA_KIND,
  CREDIT_PACK_LOOKUP_KEYS,
  CREDIT_PACKS,
  type CreditCheckoutRequest,
  type CreditPackState,
  type CreditsState,
  creditPackFromMetadata,
  creditPackLookupKey,
} from "@whilo/contracts/credits";
import { isDynamicRecord, isOneOf, isString } from "@whilo/contracts/runtime-values";
import { sourceText } from "@whilo/i18n/source";
import { Context, Effect, Layer } from "effect";
import {
  BillingError,
  type BillingOperationError,
  billingCall,
  OPEN_STATUSES_SQL,
  stripeFailure,
  stripeRequest,
} from "./billing-errors";
import type { StripeClient, StripeEvent, StripePrice, StripeRequestError, StripeTransportError } from "./stripe-client";
import { isBillingCurrency } from "./stripe-client";

/** Prices change only when `stripe-bootstrap.ts` runs, so each isolate reads them once in this time. */
const PRICE_TTL_MS = 5 * 60_000;
const priceCache = new Map<string, { expiresAt: number; prices: ReadonlyMap<string, StripePrice> }>();
/** A Checkout page lives this long, as a subscription page does. */
const CHECKOUT_SESSION_ID_PATTERN = /^[A-Za-z0-9_:-]{1,250}$/u;

export interface CreditsServiceOptions {
  database: D1Database;
  stripe: StripeClient;
  secretKey: string;
  now: () => number;
  /** The Stripe customer of the account. Server plans, the license and credits use the same customer. */
  ensureCustomer: (user: { id: string; email: string }) => Effect.Effect<string, BillingError | BillingOperationError>;
}

class CreditsDependencies extends Context.Service<
  CreditsDependencies,
  { database: D1Database; stripe: StripeClient; now: () => number }
>()("auth-api/CreditsService/Dependencies") {}

/**
 * The prepaid credits of an account: one balance in `account_credits` and one row in
 * `credit_purchases` for each paid Checkout. The webhook of a paid session grants the pack once,
 * keyed by the session id, so Stripe's retries cannot grant twice. A refund does not take credits
 * back: a refunded purchase keeps its row, and support handles a clawback by hand.
 */
export class CreditsService {
  readonly #layer: Layer.Layer<CreditsDependencies>;
  readonly #secretKey: string;
  readonly #ensureCustomer: CreditsServiceOptions["ensureCustomer"];

  constructor(options: CreditsServiceOptions) {
    this.#secretKey = options.secretKey;
    this.#ensureCustomer = options.ensureCustomer;
    this.#layer = Layer.succeed(CreditsDependencies, {
      database: options.database,
      stripe: options.stripe,
      now: options.now,
    });
  }

  /** The balance of the account, its locked currency, and the packs whose Prices exist. */
  readonly getState = Effect.fn("CreditsService.getState")(
    function* (
      this: CreditsService,
      userId: string,
    ): Effect.fn.Return<CreditsState, BillingError | BillingOperationError, CreditsDependencies> {
      const dependencies = yield* CreditsDependencies;
      const [balance, currency, prices] = yield* Effect.all(
        [
          billingCall(() =>
            dependencies.database
              .prepare("SELECT balance FROM account_credits WHERE user_id = ?")
              .bind(userId)
              .first<{ balance: number }>(),
          ),
          this.#lockedCurrency(userId),
          this.#prices(),
        ],
        { concurrency: "unbounded" },
      );
      const packs: CreditPackState[] = [];
      for (const pack of CREDIT_PACKS) {
        const price = prices.get(creditPackLookupKey(pack.id));
        if (!price) continue;
        const amounts: Partial<Record<BillingCurrency, number>> = {};
        for (const currency of BILLING_CURRENCIES) {
          const amount = priceAmount(price, currency);
          if (amount === null) break;
          amounts[currency] = amount;
        }
        if (amounts.eur !== undefined && amounts.usd !== undefined && amounts.pln !== undefined)
          packs.push({
            id: pack.id,
            credits: pack.credits,
            prices: { eur: amounts.eur, usd: amounts.usd, pln: amounts.pln },
          });
      }
      return {
        available: true,
        balance: balance?.balance ?? 0,
        currency,
        packs,
      };
    },
    (operation) => operation.pipe(Effect.provide(this.#layer)),
  ).bind(this);

  /**
   * A Stripe Checkout page in payment mode for one pack. An account has one open credits page at a
   * time: a new page closes the older ones, and a page paid while this request runs stops the new
   * one, as the license checkout does.
   */
  readonly createCheckout = Effect.fn("CreditsService.createCheckout")(
    function* (
      this: CreditsService,
      user: { id: string; email: string },
      request: Required<CreditCheckoutRequest>,
      origin: string,
    ): Effect.fn.Return<string, BillingError | BillingOperationError, CreditsDependencies> {
      const dependencies = yield* CreditsDependencies;
      const price = (yield* this.#prices()).get(creditPackLookupKey(request.pack));
      const amount = price ? priceAmount(price, request.currency) : null;
      if (!price || amount === null)
        return yield* new BillingError(503, "credits_unavailable", sourceText("error.billing.creditsUnavailable"));
      // A Stripe customer pays all its subscriptions in one currency.
      const locked = yield* this.#lockedCurrency(user.id);
      if (locked && locked !== request.currency)
        return yield* new BillingError(409, "billing_currency", sourceText("error.billing.planCurrency"));
      const pack = CREDIT_PACKS.find((entry) => entry.id === request.pack);
      if (!pack) return yield* creditsUnavailable();
      const customerId = yield* this.#ensureCustomer(user);
      const returnUrl = `${origin}/app?credits=completed`;
      const session = yield* this.#stripeCall(() =>
        dependencies.stripe.createPaymentCheckoutSession({
          customerId,
          priceId: price.id,
          currency: request.currency,
          userId: user.id,
          metadata: {
            [CREDIT_METADATA.kind]: CREDIT_METADATA_KIND,
            [CREDIT_METADATA.pack]: pack.id,
            [CREDIT_METADATA.credits]: String(pack.credits),
          },
          successUrl: returnUrl,
          cancelUrl: `${origin}/app?credits=cancelled`,
          nowSeconds: Math.floor(dependencies.now() / 1_000),
        }),
      );
      const listed = yield* this.#stripeCall(() => dependencies.stripe.listOpenCheckoutSessions(customerId));
      const pages = listed.filter((page) => sellsCredits(page) && page.url !== null);
      // The list can be read before Stripe shows the new page in it.
      if (!pages.some((page) => page.id === session.id))
        pages.push({ ...session, status: "open", created: Math.floor(dependencies.now() / 1_000), metadata: {} });
      pages.sort((left, right) => right.created - left.created || right.id.localeCompare(left.id));
      const [kept = session, ...older] = pages;
      let paid = false;
      for (const page of older) {
        const closed = yield* this.#stripeCall(() => dependencies.stripe.expireCheckoutSession(page.id));
        if (closed.status === "complete") paid = true;
      }
      if (paid) {
        yield* this.#stripeCall(() => dependencies.stripe.expireCheckoutSession(kept.id));
        return yield* creditsCheckoutPaid();
      }
      return kept.url ?? session.url;
    },
    (operation) => operation.pipe(Effect.provide(this.#layer)),
  ).bind(this);

  /**
   * Grants the pack of a paid credits Checkout session, once. The session id is the dedup key: a
   * repeated or late event finds its `credit_purchases` row and grants nothing. The grant reads the
   * pack from the session metadata, which only this service writes, and records what Stripe charged.
   */
  readonly applyCheckoutSession = Effect.fn("CreditsService.applyCheckoutSession")(
    function* (
      this: CreditsService,
      event: StripeEvent,
    ): Effect.fn.Return<void, BillingError | BillingOperationError, CreditsDependencies> {
      const dependencies = yield* CreditsDependencies;
      const object = event.data.object;
      if (event.type !== "checkout.session.completed" && event.type !== "checkout.session.async_payment_succeeded")
        return;
      if (!isDynamicRecord(object.metadata)) return;
      const metadata = object.metadata;
      if (metadata[CREDIT_METADATA.kind] !== CREDIT_METADATA_KIND) return;
      if (object.mode !== "payment" || object.payment_status !== "paid") return;
      const sessionId = isString(object.id) && CHECKOUT_SESSION_ID_PATTERN.test(object.id) ? object.id : null;
      const userId = isString(metadata[BILLING_METADATA.userId]) ? metadata[BILLING_METADATA.userId] : null;
      // Stripe metadata is string to string; drop any other value before the pack check reads it.
      const stringMetadata: Record<string, string> = {};
      for (const [key, val] of Object.entries(metadata)) if (isString(val)) stringMetadata[key] = val;
      const pack = creditPackFromMetadata(stringMetadata);
      if (!sessionId || !userId || !pack) {
        console.warn("billing: credits checkout session has no grant", { sessionId, eventId: event.id });
        return;
      }
      const user = yield* billingCall(() =>
        dependencies.database.prepare("SELECT id FROM users WHERE id = ?").bind(userId).first<{ id: string }>(),
      );
      if (!user) {
        console.warn("billing: credits checkout session names no account", { sessionId });
        return;
      }
      const amount =
        isOneOf(BILLING_CURRENCIES, object.currency) && isCount(object.amount_total)
          ? { amount: object.amount_total, currency: object.currency }
          : { amount: null, currency: null };
      const now = dependencies.now();
      // The purchase row is the grant receipt: only the first write of a session adds the balance.
      const granted = yield* billingCall(() =>
        dependencies.database
          .prepare(
            `INSERT INTO credit_purchases(stripe_session_id, user_id, pack, credits, amount, currency, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT(stripe_session_id) DO NOTHING`,
          )
          .bind(sessionId, userId, pack.id, pack.credits, amount.amount, amount.currency, now)
          .run(),
      );
      if (granted.meta.changes !== 1) return;
      yield* billingCall(() =>
        dependencies.database
          .prepare(
            `INSERT INTO account_credits(user_id, balance, updated_at) VALUES (?, ?, ?)
             ON CONFLICT(user_id) DO UPDATE SET balance = balance + excluded.balance, updated_at = excluded.updated_at`,
          )
          .bind(userId, pack.credits, now)
          .run(),
      );
    },
    (operation) => operation.pipe(Effect.provide(this.#layer)),
  ).bind(this);

  /** The currency of the account's open subscriptions and licenses. A Stripe customer pays in one. */
  readonly #lockedCurrency = Effect.fn("CreditsService.lockedCurrency")(function* (
    this: CreditsService,
    userId: string,
  ): Effect.fn.Return<BillingCurrency | null, BillingError | BillingOperationError, CreditsDependencies> {
    const dependencies = yield* CreditsDependencies;
    const row = yield* billingCall(() =>
      dependencies.database
        .prepare(
          `SELECT currency FROM billing_subscriptions WHERE user_id = ?1 AND status IN ${OPEN_STATUSES_SQL}
           UNION ALL
           SELECT currency FROM licenses WHERE user_id = ?1 AND status IN ${OPEN_STATUSES_SQL}
           LIMIT 1`,
        )
        .bind(userId)
        .first<{ currency: string }>(),
    );
    return row && isBillingCurrency(row.currency) ? row.currency : null;
  });

  /**
   * The Price of each pack, or none when the Stripe account has none. One read gets all the packs.
   * A Price whose metadata names another pack is not used, so a wrong lookup key cannot sell it.
   */
  readonly #prices = Effect.fn("CreditsService.prices")(function* (
    this: CreditsService,
  ): Effect.fn.Return<ReadonlyMap<string, StripePrice>, BillingError | BillingOperationError, CreditsDependencies> {
    const dependencies = yield* CreditsDependencies;
    const now = dependencies.now();
    const cached = priceCache.get(this.#secretKey);
    if (cached && cached.expiresAt > now) return cached.prices;
    const list = yield* this.#stripeCall(() => dependencies.stripe.listPricesByLookupKeys(CREDIT_PACK_LOOKUP_KEYS));
    const prices = new Map<string, StripePrice>();
    for (const price of list) {
      const pack = creditPackFromMetadata(price.metadata);
      if (price.lookup_key !== null && pack && price.lookup_key === creditPackLookupKey(pack.id))
        prices.set(price.lookup_key, price);
      else console.warn("billing: credits price metadata does not match its lookup key", { priceId: price.id });
    }
    priceCache.set(this.#secretKey, { expiresAt: now + PRICE_TTL_MS, prices });
    return prices;
  });

  readonly #stripeCall = Effect.fn("CreditsService.stripeCall")(
    <T>(call: () => Effect.Effect<T, StripeRequestError | StripeTransportError>) =>
      stripeRequest(call).pipe(Effect.mapError(stripeFailure)),
  );
}

function isCount(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

/** The amount of a Price in one currency: its base amount, or the amount of that currency option. */
function priceAmount(price: StripePrice, currency: BillingCurrency): number | null {
  const amount = price.currency === currency ? price.unit_amount : price.currency_options?.[currency]?.unit_amount;
  return amount !== null && amount !== undefined && Number.isSafeInteger(amount) && amount >= 0 ? amount : null;
}

/** True for an open Checkout page that sells credits. */
function sellsCredits(page: { metadata: Readonly<Record<string, string>> }): boolean {
  return page.metadata[CREDIT_METADATA.kind] === CREDIT_METADATA_KIND;
}

function creditsUnavailable(): BillingError {
  return new BillingError(503, "credits_unavailable", sourceText("error.billing.creditsUnavailable"));
}

function creditsCheckoutPaid(): BillingError {
  return new BillingError(409, "credits_checkout_paid", sourceText("error.billing.creditsCheckoutPaid"));
}
