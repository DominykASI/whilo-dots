import type { BillingCurrency } from "@whilo/contracts/billing";
import type { CreditPackId, CreditsState } from "@whilo/contracts/credits";
import { Button } from "@whilo/ui";
import { formatMinorMoney } from "@whilo/ui/features/billing/money";
import { guessHostedCurrency, HOSTED_BILLING_CURRENCY } from "@whilo/ui/features/servers/HostedServerPricing";
import { useText } from "@whilo/ui/text";
import { createEffect, createSignal, For, Show } from "solid-js";
import { WebHostPage } from "./WebHostPage";
import type { WebCreditsCalls } from "./web-credits";

/**
 * The Credits page of the web workspace: the prepaid balance of the account and the packs that Stripe
 * sells. A Buy goes to Stripe Checkout; the return link reopens this page with the outcome. The page
 * needs no host: credits belong to the account.
 */
export function WebCreditsPage(props: {
  calls: WebCreditsCalls;
  onBack: () => void;
  /** The outcome of the last Checkout return, or null. */
  notice?: "completed" | "cancelled" | null | undefined;
  onNoticeConsumed?: (() => void) | undefined;
}) {
  const { t, format } = useText();
  const [state, setState] = createSignal<{
    loading: boolean;
    error: string | null;
    credits: CreditsState | null;
  }>({ loading: true, error: null, credits: null });
  const [buying, setBuying] = createSignal<CreditPackId | null>(null);
  const [checkoutError, setCheckoutError] = createSignal<string | null>(null);

  async function load() {
    setState((current) => ({ ...current, loading: true, error: null }));
    try {
      const credits = await props.calls.getState();
      setState({ loading: false, error: null, credits });
    } catch (error) {
      setState({
        loading: false,
        error: error instanceof Error ? error.message : t("billing.credits.loadFailed"),
        credits: null,
      });
    }
  }

  createEffect(
    () => props.calls,
    () => void load(),
  );

  /** The currency of the packs: the account's locked one, else the guess of the region. */
  const currency = (): BillingCurrency => state().credits?.currency ?? HOSTED_BILLING_CURRENCY[guessHostedCurrency()];

  async function buy(pack: CreditPackId) {
    setBuying(pack);
    setCheckoutError(null);
    try {
      await props.calls.openCheckout({ pack, currency: currency() });
    } catch (error) {
      setCheckoutError(error instanceof Error ? error.message : t("billing.credits.checkoutFailed"));
      setBuying(null);
    }
  }

  const balance = () => state().credits?.balance ?? 0;
  return (
    <WebHostPage title={t("app.rail.credits")} onBack={props.onBack}>
      <Show when={props.notice}>
        {(notice) => (
          <p class={notice() === "completed" ? "web-credits-notice" : "web-credits-notice web-credits-notice-muted"}>
            {t(notice() === "completed" ? "billing.credits.success" : "billing.credits.cancelled")}
          </p>
        )}
      </Show>
      <Show when={state().error}>{(error) => <p class="web-credits-note web-credits-error">{error()}</p>}</Show>
      <Show when={checkoutError()}>{(error) => <p class="web-credits-note web-credits-error">{error()}</p>}</Show>
      <Show when={state().credits?.available === false}>
        <p class="web-credits-note">{t("billing.credits.unavailable")}</p>
      </Show>
      <Show when={!state().loading && state().credits?.available}>
        <section class="web-credits-balance" aria-label={t("billing.credits.balance")}>
          <span class="web-credits-balance-label">{t("billing.credits.balance")}</span>
          <span class="web-credits-balance-value">{t("billing.credits.credits", { count: balance() })}</span>
        </section>
        <p class="web-credits-note">{t("billing.credits.description")}</p>
        <Show
          when={(state().credits?.packs.length ?? 0) > 0}
          fallback={<p class="web-credits-note">{t("billing.credits.empty")}</p>}
        >
          <ul class="web-credits-packs">
            <For each={state().credits?.packs ?? []}>
              {(pack) => (
                <li class="web-credits-pack">
                  <span class="web-credits-pack-credits">{t("billing.credits.credits", { count: pack.credits })}</span>
                  <span class="web-credits-pack-price">
                    {formatMinorMoney(format, pack.prices[currency()], currency())}
                  </span>
                  <Button variant="secondary" disabled={buying() !== null} onClick={() => void buy(pack.id)}>
                    {buying() === pack.id ? t("billing.credits.buying") : t("billing.credits.buy")}
                  </Button>
                </li>
              )}
            </For>
          </ul>
        </Show>
      </Show>
      <Show when={state().loading}>
        <p class="web-credits-note">{t("webClient.topics.loading")}</p>
      </Show>
    </WebHostPage>
  );
}
