import { BILLING_CURRENCIES, type BillingCurrency, isStripeCheckoutUrl } from "./billing";
import { isBoolean, isDynamicRecord, isNumber, isOneOf, isString } from "./runtime-values";

/**
 * Account credits: a prepaid balance that an account buys once through Stripe Checkout in payment
 * mode. A pack is one Price; its metadata names the pack and the credits it grants. The webhook of a
 * paid session adds the credits once, keyed by the session id, so a repeated event cannot grant twice.
 * Credits are not money: they have no refund path of their own and no expiry.
 */

export type CreditPackId = "small" | "medium" | "large" | "xl";

/** One credit pack: the credits it grants and its price in each currency, in minor units. */
export interface CreditPack {
  id: CreditPackId;
  credits: number;
}

/** The packs that Stripe sells, one Price each. */
export const CREDIT_PACKS: readonly CreditPack[] = [
  { id: "small", credits: 2_500 },
  { id: "medium", credits: 7_000 },
  { id: "large", credits: 15_000 },
  { id: "xl", credits: 32_000 },
];

/** The price of each pack for one payment, in minor units. Set prices, not conversions. */
export const CREDIT_PACK_PRICES: Readonly<Record<CreditPackId, Readonly<Record<BillingCurrency, number>>>> = {
  small: { eur: 900, usd: 1_000, pln: 4_000 },
  medium: { eur: 2_200, usd: 2_500, pln: 10_000 },
  large: { eur: 4_500, usd: 5_000, pln: 20_000 },
  xl: { eur: 9_000, usd: 10_000, pln: 40_000 },
};

/** The Stripe Price lookup key of one pack. `stripe-bootstrap.ts` creates them. */
export function creditPackLookupKey(pack: CreditPackId): string {
  return `whilo_credits_${pack}`;
}

/** The lookup keys of all credit Prices. */
export const CREDIT_PACK_LOOKUP_KEYS: readonly string[] = CREDIT_PACKS.map((pack) => creditPackLookupKey(pack.id));
/** The Stripe Product of the credits. */
export const CREDIT_PRODUCT_ID = "whilo_credits";

/**
 * The metadata of a credits Price and Checkout session. It names the account with
 * `BILLING_METADATA.userId` and has no subscription and no server id, so the subscription sync of the
 * server plans and the license ignores it.
 */
export const CREDIT_METADATA = {
  kind: "whilo_kind",
  /** The pack id of the Price or session. */
  pack: "whilo_credit_pack",
  /** The credits of the pack, so the webhook grants the Price's amount and not a stored copy. */
  credits: "whilo_credit_credits",
  /**
   * The amounts and credits of all packs as one value, so a bootstrap run can see that a Price is up
   * to date: a change makes a new Price.
   */
  signature: "whilo_credit_signature",
} as const;
export const CREDIT_METADATA_KIND = "credits";

export interface CreditPackState extends CreditPack {
  /** The price of the pack in each currency, in minor units. */
  prices: Readonly<Record<BillingCurrency, number>>;
}

export interface CreditsState {
  /** False when the account server has no billing. The app then shows no credits. */
  available: boolean;
  /** The prepaid balance of the account, in credits. */
  balance: number;
  /**
   * The currency of the account's open subscriptions. A Stripe customer pays in one currency, so a
   * new pack must use it. Null when the account has no open subscription.
   */
  currency: BillingCurrency | null;
  /** The packs on sale. A pack whose Price is missing is left out. */
  packs: CreditPackState[];
}

export interface CreditCheckoutRequest {
  pack: CreditPackId;
  currency: BillingCurrency;
}

export const CREDITS_UNAVAILABLE_STATE: CreditsState = {
  available: false,
  balance: 0,
  currency: null,
  packs: [],
};

function isCount(value: unknown): value is number {
  return isNumber(value) && Number.isSafeInteger(value) && value >= 0;
}

function isCreditPackId(value: unknown): value is CreditPackId {
  return isOneOf(
    CREDIT_PACKS.map((pack) => pack.id),
    value,
  );
}

function parseCreditPack(value: unknown): CreditPackState | null {
  if (!isDynamicRecord(value) || !isCreditPackId(value.id) || !isCount(value.credits)) return null;
  const pack = CREDIT_PACKS.find((entry) => entry.id === value.id);
  if (!pack || pack.credits !== value.credits) return null;
  const rawPrices = value.prices;
  if (!isDynamicRecord(rawPrices)) return null;
  const price = (currency: BillingCurrency) => {
    const amount = rawPrices[currency];
    return isCount(amount) ? amount : null;
  };
  const eur = price("eur");
  const usd = price("usd");
  const pln = price("pln");
  if (eur === null || usd === null || pln === null) return null;
  return { id: value.id, credits: value.credits, prices: { eur, usd, pln } };
}

/** Returns null for a value that is not a credits state in the account server shape. */
export function parseCreditsState(value: unknown): CreditsState | null {
  if (
    !isDynamicRecord(value) ||
    !isBoolean(value.available) ||
    !isCount(value.balance) ||
    !(value.currency === null || isOneOf(BILLING_CURRENCIES, value.currency)) ||
    !Array.isArray(value.packs)
  ) {
    return null;
  }
  const packs: CreditPackState[] = [];
  for (const item of value.packs) {
    const pack = parseCreditPack(item);
    if (!pack) return null;
    packs.push(pack);
  }
  return {
    available: value.available,
    balance: value.balance,
    currency: value.currency,
    packs,
  };
}

export function parseCreditCheckoutRequest(value: unknown): Required<CreditCheckoutRequest> | null {
  if (!isDynamicRecord(value) || !isCreditPackId(value.pack) || !isOneOf(BILLING_CURRENCIES, value.currency))
    return null;
  return { pack: value.pack, currency: value.currency };
}

/** The Stripe Checkout URL of a credits purchase. */
export function parseCreditCheckoutUrl(value: unknown): string | null {
  return isString(value) && isStripeCheckoutUrl(value) ? value : null;
}

/**
 * The pack that a credits Checkout session or Price sells, read from its metadata. Null for any other
 * value, so a session without the pack keys never grants credits.
 */
export function creditPackFromMetadata(metadata: Readonly<Record<string, string>>): CreditPack | null {
  const id = metadata[CREDIT_METADATA.pack];
  const credits = Number(metadata[CREDIT_METADATA.credits]);
  if (!isCreditPackId(id) || !Number.isSafeInteger(credits) || credits < 1) return null;
  const pack = CREDIT_PACKS.find((entry) => entry.id === id);
  return pack && pack.credits === credits ? pack : null;
}
