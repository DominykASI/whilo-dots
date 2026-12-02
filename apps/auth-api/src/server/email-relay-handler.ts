import { Effect, Result } from "effect";
import { type SmtpConnector, sendRelayedEmail } from "./smtp-email-delivery";

function mailrelayConfig(env: unknown): { account: string; apiKey: string } | null {
  if (typeof env !== "object" || env === null) return null;
  if (!("MAILRELAY_ACCOUNT" in env) || !("MAILRELAY_API_KEY" in env)) return null;
  const { MAILRELAY_ACCOUNT: account, MAILRELAY_API_KEY: apiKey } = env;
  if (typeof account !== "string" || typeof apiKey !== "string" || !account || !apiKey) return null;
  return { account, apiKey };
}

interface RelayedEmailBody {
  config?: { from?: unknown };
  message?: {
    email?: unknown;
    replyTo?: unknown;
    content?: { subject?: unknown; text?: unknown; html?: unknown };
  };
}

function relayError(error: string, status = 502): Response {
  return Response.json({ error }, { status });
}

async function sendViaMailrelayApi(request: Request, account: string, apiKey: string): Promise<Response> {
  let body: RelayedEmailBody;
  try {
    body = await request.json();
  } catch {
    return relayError("smtp_invalid_relay_request", 400);
  }
  const from = body.config?.from;
  const email = body.message?.email;
  const content = body.message?.content;
  const replyTo = body.message?.replyTo;
  if (
    typeof from !== "string" ||
    typeof email !== "string" ||
    !content ||
    typeof content.subject !== "string" ||
    typeof content.text !== "string" ||
    typeof content.html !== "string"
  ) {
    return relayError("smtp_invalid_relay_request", 400);
  }
  const headers: Record<string, string> = {};
  if (typeof replyTo === "string" && replyTo) headers["Reply-To"] = replyTo;
  let response: Response;
  try {
    response = await fetch(`https://${account}/api/v1/send_emails`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-AUTH-TOKEN": apiKey },
      body: JSON.stringify({
        from: { email: from },
        to: [{ email }],
        subject: content.subject,
        text_part: content.text,
        html_part: content.html,
        ...(Object.keys(headers).length > 0 ? { headers } : {}),
      }),
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(20_000)]),
    });
  } catch {
    return relayError("email_delivery_unknown");
  }
  if (response.status === 200 || response.status === 201) return new Response(null, { status: 204 });
  if (response.status === 429) return relayError("email_delivery_rate_limited");
  if (response.status >= 500) return relayError("email_delivery_unknown");
  return relayError("smtp_recipient_failed");
}

export function createEmailRelayHandler(connector?: SmtpConnector) {
  return {
    async fetch(request: Request, env?: unknown): Promise<Response> {
      if (request.method !== "POST") return new Response(null, { status: 405 });
      const mailrelay = mailrelayConfig(env);
      if (mailrelay) {
        return sendViaMailrelayApi(request, mailrelay.account, mailrelay.apiKey);
      }
      const result = await Effect.runPromise(Effect.result(sendRelayedEmail(request, connector)), {
        signal: request.signal,
      });
      if (Result.isSuccess(result)) return new Response(null, { status: 204 });
      return Response.json({ error: result.failure.message }, { status: 502 });
    },
  };
}
