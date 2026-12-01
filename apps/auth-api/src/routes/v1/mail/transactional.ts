import { createFileRoute } from "@tanstack/solid-router";
import { Effect } from "effect";
import { adminTokenMatches } from "../../../server/admin-token";
import { runApiResponse } from "../../../server/effect-runtime";
import { JsonBodyError, readRequestBytes } from "../../../server/json-body";
import { sendTransactionalMail, TRANSACTIONAL_MAIL_BODY_LIMIT } from "../../../server/mail-relay";
import { apiError, authErrorResponse, bearerToken, requestMailRelay } from "../../../server/request-auth";

// Machine-to-machine mail relay for Whilo Pets sign-in codes and similar transactional mail. One
// shared bearer token (`MAIL_RELAY_TOKEN` secret) guards it; the mailbox always sets the sender.
export const Route = createFileRoute("/v1/mail/transactional")({
  server: {
    handlers: {
      POST: ({ request }) =>
        runApiResponse(
          Effect.gen(function* () {
            const token = bearerToken(request);
            if (!token) return apiError(401, "unauthorized", "A bearer token is required.");
            const { token: relayToken, bindings } = requestMailRelay();
            if (!relayToken?.trim()) {
              return apiError(503, "mail_relay_unavailable", "Transactional mail is not configured.");
            }
            if (!(yield* adminTokenMatches(relayToken.trim(), token))) {
              return apiError(401, "unauthorized", "The bearer token is invalid.");
            }
            const bytes = yield* readRequestBytes(request, TRANSACTIONAL_MAIL_BODY_LIMIT);
            const body = yield* Effect.try({
              try: () => JSON.parse(new TextDecoder().decode(bytes)),
              catch: () => new JsonBodyError(400, "invalid_json", "The request body is invalid."),
            });
            yield* sendTransactionalMail(bindings, body);
            return new Response(null, { status: 204 });
          }),
          authErrorResponse,
        ),
    },
  },
});
