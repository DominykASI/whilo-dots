import type { CreditCheckoutRequest } from "@whilo/contracts/credits";
import { type CreditsState, parseCreditCheckoutUrl, parseCreditsState } from "@whilo/contracts/credits";
import { isDynamicRecord, isString } from "@whilo/contracts/runtime-values";
import { currentText } from "@whilo/ui/text";

const REQUEST_TIMEOUT_MS = 15_000;

/**
 * The credits calls of the signed-in browser, through the `/api/browser/v1/me/credits...` operations.
 * Checkout goes only to a Stripe Checkout URL.
 */
export interface WebCreditsCalls {
  getState(): Promise<CreditsState>;
  /** Opens the Stripe Checkout page of the pack. Resolves once the browser goes there. */
  openCheckout(checkout: Required<CreditCheckoutRequest>): Promise<void>;
}

export function createWebCreditsCalls(
  accountFetch: typeof fetch,
  navigate: (url: string) => void = (url) => window.location.assign(url),
): WebCreditsCalls {
  async function request<T>(path: string, decode: (value: unknown) => T | null, body?: string): Promise<T | null> {
    const post = body !== undefined;
    const response = await accountFetch(`/api/browser/${path}`, {
      method: post ? "POST" : "GET",
      credentials: "same-origin",
      cache: "no-store",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      headers: post ? { "Content-Type": "application/json", "X-Whilo-Browser": "1" } : {},
      ...(post ? { body } : {}),
    }).catch(() => {
      throw new Error(errorMessage(null));
    });
    const value = await response.json().catch(() => null);
    if (!response.ok) throw new Error(errorMessage(value));
    return decode(value);
  }

  return {
    async getState() {
      const state = await request("v1/me/credits", parseCreditsState);
      if (!state) throw new Error(currentText().sourceText("error.billing.invalidResponse"));
      return state;
    },
    async openCheckout(checkout) {
      const url = await request(
        "v1/me/credits/checkout",
        (value) => (isDynamicRecord(value) && isString(value.url) ? parseCreditCheckoutUrl(value.url) : null),
        JSON.stringify(checkout),
      );
      if (!url) throw new Error(currentText().sourceText("error.billing.notStripePage"));
      navigate(url);
    },
  };
}

function errorMessage(value: unknown): string {
  if (isDynamicRecord(value) && isDynamicRecord(value.error) && isString(value.error.message))
    return value.error.message;
  return currentText().t("webClient.error.requestFailed");
}
