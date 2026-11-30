// Runs the real account server hosted-server service on a migrated SQLite database, with a boat API
// that makes and stops sandboxes. A new account gets one hosted server without a plan on its first
// hosted server list: it provisions like a paid one, runs for 30 minutes, and stops with the
// `plan_ended` error when the time ends, so the clients show the paywall. An account that already
// has a server, a subscription, or a trial does not get another one, and an old account with no
// server or subscription still gets one.
//
// Run: bun run test:hosted-trial
// It writes .whilo-build/hosted-trial-e2e/report.json and exits non-zero on a failure.
import { readdirSync, readFileSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { Effect } from "effect";
import { createAccountAnalytics } from "../src/server/account-analytics";
import { HostedServerService } from "../src/server/hosted-server-service";
import type { AuthUser } from "../src/server/types";
import { sqliteD1 } from "./sqlite-d1";

const ROOT = resolve(import.meta.dirname, "../../..");
const OUT = join(ROOT, ".whilo-build", "hosted-trial-e2e");
const MIGRATIONS = join(ROOT, "apps", "auth-api", "migrations");
const MINUTE = 60_000;
const HOUR = 60 * MINUTE;

const checks: { name: string; passed: boolean; detail?: unknown }[] = [];
function check(name: string, passed: boolean, detail?: unknown) {
  checks.push({ name, passed, ...(detail === undefined ? {} : { detail }) });
}

const user = (id: string): AuthUser => ({
  id,
  email: `${id}@example.test`,
  name: null,
  avatarUrl: null,
  analyticsEnabled: null,
  chatColor: null,
});

async function run() {
  const database = new DatabaseSync(":memory:");
  database.exec("PRAGMA foreign_keys = ON");
  for (const name of readdirSync(MIGRATIONS).sort()) database.exec(readFileSync(join(MIGRATIONS, name), "utf8"));
  const t0 = Date.UTC(2026, 9, 23, 12);
  const clock = { now: t0 };
  const addUser = database.prepare(
    "INSERT INTO users(id, identity_key, email, created_at, updated_at) VALUES (?, ?, ?, ?, ?)",
  );
  // A new account: the trial needs no subscription and no wait.
  addUser.run("newbie", "email:newbie@example.test", "newbie@example.test", t0, t0);
  // An account older than a day with no server and no subscription still gets the trial.
  addUser.run("elder", "email:elder@example.test", "elder@example.test", t0 - 25 * HOUR, t0 - 25 * HOUR);
  // An old account that already paid once does not get a trial.
  addUser.run("payer", "email:payer@example.test", "payer@example.test", t0 - 25 * HOUR, t0 - 25 * HOUR);
  database
    .prepare(
      `INSERT INTO billing_subscriptions(
         stripe_subscription_id, user_id, stripe_customer_id, server_id, plan, interval, currency,
         status, current_period_end, cancel_at_period_end, updated_at
       ) VALUES ('sub_old', 'payer', 'cus_old', NULL, 'starter', 'month', 'usd', 'canceled', ?, 0, ?)`,
    )
    .run(t0 - HOUR, t0 - HOUR);
  // An account with a server already does not get a trial.
  addUser.run("busy", "email:busy@example.test", "busy@example.test", t0, t0);
  database
    .prepare(
      `INSERT INTO hosted_servers(
         server_id, owner_user_id, name, size, plan, billing_interval, currency,
         desired_state, observed_state, idempotency_key, created_at, updated_at
       ) VALUES ('srv_busy', 'busy', 'Paid server', 'small', 'starter', 'month', 'usd',
         'stopped', 'stopped', 'key-busy', ?, ?)`,
    )
    .run(t0, t0);

  const calls: string[] = [];
  const sandboxes = new Map<string, string>();
  let created = 0;
  const boatFetch = async (input: string, init: RequestInit) => {
    const path = new URL(input).pathname.replace("/api/v1", "");
    const method = init.method ?? "GET";
    calls.push(`${method} ${path}`);
    if (path === "/sandboxes" && method === "POST") {
      created += 1;
      const id = `bx_trial_${created}`;
      sandboxes.set(id, "running");
      return Response.json({ ok: true, sandbox: { id, state: "running" } });
    }
    const sandboxId = decodeURIComponent(path.split("/")[2] ?? "");
    if (path.endsWith("/stop") && method === "POST") {
      sandboxes.set(sandboxId, "archived");
      return Response.json({ ok: true });
    }
    if (method === "GET") {
      return Response.json({ ok: true, sandbox: { id: sandboxId, state: sandboxes.get(sandboxId) ?? "archived" } });
    }
    return Response.json({ ok: true });
  };
  const events: { name: string; action: string | null }[] = [];
  const work: Promise<void>[] = [];
  const analytics = createAccountAnalytics({
    clientId: "client",
    clientSecret: "secret",
    fetch: async (_input, init) => {
      const body = JSON.parse(String(init.body));
      const properties = body.payload.properties;
      events.push({
        name: body.payload.name,
        action: typeof properties?.action === "string" ? properties.action : null,
      });
      return new Response(null, { status: 200 });
    },
    schedule: (send) => work.push(Effect.runPromise(send)),
    database: sqliteD1(database),
  });
  const service = new HostedServerService(
    {
      DB: sqliteD1(database),
      HOSTED_SERVERS_ENABLED: "true",
      HOSTED_SERVERS_ALLOWED_USER_IDS: "*",
      HOSTED_SERVER_TEMPLATE: "whilo-template",
      BOAT_API_KEY: "boat-key",
      REMOTE_TICKET_PRIVATE_JWK: JSON.stringify({ d: "trial-e2e" }),
    },
    {
      fetch: boatFetch,
      now: () => clock.now,
      analytics,
      schedule: (effect) => work.push(Effect.runPromise(effect)),
    },
  );
  const list = async (who: AuthUser) => {
    const result = await Effect.runPromise(service.list(who));
    await Promise.all(work.splice(0));
    return result;
  };
  const row = (serverId: string) =>
    database
      .prepare(
        `SELECT owner_user_id, desired_state, observed_state, observed_error, is_trial, trial_ends_at,
           provider_sandbox_id
         FROM hosted_servers WHERE server_id = ?`,
      )
      .get(serverId);
  const serversOf = (who: AuthUser) =>
    database
      .prepare("SELECT server_id FROM hosted_servers WHERE owner_user_id = ? ORDER BY created_at")
      .all(who.id)
      .map((entry) => entry.server_id)
      .filter((serverId): serverId is string => typeof serverId === "string");

  // A new account gets the trial on its first list, without Stripe.
  const newbieList = await list(user("newbie"));
  const newbieServers = serversOf(user("newbie"));
  check("a new account gets one hosted server on its first list", newbieServers.length === 1, newbieList);
  const newbieId = newbieServers[0] ?? "";
  const newbieRow = row(newbieId);
  check(
    "the trial row is marked, runs 30 minutes, and waits for no payment",
    newbieRow?.is_trial === 1 && newbieRow.trial_ends_at === t0 + 30 * MINUTE && newbieRow.desired_state === "running",
    newbieRow,
  );
  check(
    "the trial server provisions without a plan",
    newbieRow?.observed_state === "running" && newbieRow.provider_sandbox_id !== null && created === 1,
    { row: newbieRow, calls },
  );
  check(
    "analytics gets the trial start",
    events.some((event) => event.action === "trial_started"),
    events,
  );
  check(
    "the list reports the trial fields",
    newbieList.servers.length === 1 &&
      newbieList.servers[0]?.isTrial === true &&
      newbieList.servers[0]?.trialEndsAt === t0 + 30 * MINUTE,
    newbieList.servers,
  );

  await list(user("newbie"));
  check("a second list does not add another trial", serversOf(user("newbie")).length === 1);

  const elderList = await list(user("elder"));
  const elderId = serversOf(user("elder"))[0] ?? "";
  check(
    "an old account with no server or subscription gets the trial",
    elderList.servers.length === 1 && row(elderId)?.is_trial === 1,
    { servers: elderList.servers, row: row(elderId) },
  );

  const payerList = await list(user("payer"));
  check("an account that paid before gets no trial", payerList.servers.length === 0, payerList.servers);

  const busyList = await list(user("busy"));
  check(
    "an account with a server gets no trial",
    busyList.servers.length === 1 &&
      busyList.servers[0]?.serverId === "srv_busy" &&
      busyList.servers[0]?.isTrial !== true,
    busyList.servers,
  );

  // The trial runs: the status read reports it, and the server stays up before the end.
  const during = await Effect.runPromise(service.status(user("newbie"), newbieId));
  check(
    "the status reports the trial end",
    during.isTrial === true && during.trialEndsAt === t0 + 30 * MINUTE && during.state === "running",
    during,
  );
  clock.now = t0 + 10 * MINUTE;
  await Effect.runPromise(service.tick(clock.now));
  await Promise.all(work.splice(0));
  check("the trial server still runs before its end", row(newbieId)?.observed_state === "running", row(newbieId));

  // The free time ends: the cron stops the server and reports the ended plan, like an unpaid one.
  clock.now = t0 + 31 * MINUTE;
  const expired = await Effect.runPromise(service.tick(clock.now));
  await Promise.all(work.splice(0));
  const ended = row(newbieId);
  check(
    "the cron stops the trial server when the time ends",
    ended?.desired_state === "stopped" && ended.observed_error === "plan_ended" && expired.stopped >= 1,
    { result: expired, row: ended },
  );
  check(
    "the stopped trial sandbox is stopped at the provider",
    calls.includes("POST /sandboxes/bx_trial_1/stop") && sandboxes.get("bx_trial_1") === "archived",
    calls,
  );
  const after = await Effect.runPromise(service.status(user("newbie"), newbieId));
  check(
    "the status still marks the server a trial, so the client can name its end",
    after.isTrial === true && after.error === "plan_ended",
    after,
  );
  await list(user("newbie"));
  check("an ended trial does not start another", serversOf(user("newbie")).length === 1);

  // An account that is not allowed gets no trial.
  addUser.run("blocked", "email:blocked@example.test", "blocked@example.test", t0, t0);
  const before = serversOf(user("blocked")).length;
  const strict = new HostedServerService(
    {
      DB: sqliteD1(database),
      HOSTED_SERVERS_ENABLED: "true",
      HOSTED_SERVER_TEMPLATE: "whilo-template",
      BOAT_API_KEY: "boat-key",
      REMOTE_TICKET_PRIVATE_JWK: JSON.stringify({ d: "trial-e2e" }),
    },
    { fetch: boatFetch, now: () => clock.now, analytics, schedule: (effect) => work.push(Effect.runPromise(effect)) },
  );
  await Effect.runPromise(strict.list(user("blocked")));
  await Promise.all(work.splice(0));
  check("an account outside the allow list gets no trial", serversOf(user("blocked")).length === before);

  const passed = checks.every((entry) => entry.passed);
  await mkdir(OUT, { recursive: true });
  await writeFile(join(OUT, "report.json"), `${JSON.stringify({ passed, checks }, null, 2)}\n`);
  for (const entry of checks) console.log(`${entry.passed ? "PASS" : "FAIL"} ${entry.name}`);
  if (!passed) process.exitCode = 1;
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
