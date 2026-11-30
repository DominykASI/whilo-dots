import { isDynamicRecord, isString } from "@whilo/contracts/runtime-values";
import { Effect } from "effect";
import { AuthServiceError, emailDeliveryFailure, isEmailDeliveryFailure, normalizeEmail } from "./auth-service";
import { type EmailDeliveryBindings, readSmtpConfig } from "./email-delivery";
import { type PreparedEmailMessage, sendPrivateEmail } from "./smtp-email-delivery";

// `POST /v1/mail/transactional`: one bearer-token caller sends plain-text mail through the same
// SMTP path as the account emails, so a service such as Whilo Pets does not need its own mail
// password. The sending mailbox always decides `From`; a `from` field in the body is ignored.
export const TRANSACTIONAL_MAIL_SUBJECT_LIMIT = 200;
export const TRANSACTIONAL_MAIL_TEXT_LIMIT = 20 * 1024;
// The body limit leaves room for the JSON framing around a largest text.
export const TRANSACTIONAL_MAIL_BODY_LIMIT = TRANSACTIONAL_MAIL_TEXT_LIMIT + 4 * 1024;

const invalidMail = () => new AuthServiceError(400, "invalid_mail", "The message is invalid.");
const mailUnavailable = () =>
  new AuthServiceError(503, "mail_relay_unavailable", "Transactional mail delivery is not configured.");

export const sendTransactionalMail = Effect.fn("MailRelay.send")(function* (
  bindings: EmailDeliveryBindings,
  input: unknown,
) {
  if (!isDynamicRecord(input)) return yield* invalidMail();
  const { to, subject, text } = input;
  if (
    !isString(to) ||
    !isString(subject) ||
    subject.length === 0 ||
    subject.length > TRANSACTIONAL_MAIL_SUBJECT_LIMIT ||
    /[\r\n]/u.test(subject) ||
    !isString(text) ||
    text.length === 0 ||
    new TextEncoder().encode(text).length > TRANSACTIONAL_MAIL_TEXT_LIMIT
  ) {
    return yield* invalidMail();
  }
  const email = yield* Effect.try({
    try: () => normalizeEmail(to),
    catch: (error) => (error instanceof AuthServiceError ? error : invalidMail()),
  });

  const config = yield* Effect.try({ try: () => readSmtpConfig(bindings), catch: mailUnavailable });
  if (!config) return yield* mailUnavailable();

  const message: PreparedEmailMessage = {
    email,
    content: { subject, preheader: subject, text, html: renderTransactionalHtml(text) },
  };
  yield* sendPrivateEmail(config, message).pipe(
    Effect.mapError((error) => {
      if (!isEmailDeliveryFailure(error)) {
        return new AuthServiceError(502, "email_delivery_failed", "The message could not be sent.");
      }
      // A refusal of this deployment's own configuration is not an upstream failure.
      if (/^smtp_(?:invalid|port)_/u.test(error.message)) return mailUnavailable();
      return emailDeliveryFailure(error.message, "The message could not be sent.");
    }),
  );
});

/** A plain-text body as the HTML alternative: escaped text that keeps its line breaks. */
function renderTransactionalHtml(text: string): string {
  const escaped = text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  return `<!doctype html><html><body style="margin:0;padding:24px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.5;color:#161616"><div style="white-space:pre-wrap">${escaped}</div></body></html>`;
}
