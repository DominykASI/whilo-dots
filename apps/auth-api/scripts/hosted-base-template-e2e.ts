// Runs the real account server hosted-server service on a migrated SQLite database, with a boat API
// that records the create request. With `HOSTED_SERVER_TEMPLATE=base` the Worker sends no `from`
// and a self-contained setup script that provisions a base sandbox; with a snapshot name it keeps
// sending `from` and the template's env handoff.
//
// Run: bun run test:hosted-base-template
// It writes .whilo-build/hosted-base-template-e2e/report.json and exits non-zero on a failure.
import { readdirSync, readFileSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { Effect } from "effect";
import { type HostedServerBindings, HostedServerService } from "../src/server/hosted-server-service";
import type { AuthUser } from "../src/server/types";
import { sqliteD1 } from "./sqlite-d1";

const ROOT = resolve(import.meta.dirname, "../../..");
const OUT = join(ROOT, ".whilo-build", "hosted-base-template-e2e");
const MIGRATIONS = join(ROOT, "apps", "auth-api", "migrations");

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

interface CreateBody {
  type?: string;
  from?: string;
  env?: Record<string, string>;
  setupScript?: string;
}

async function run() {
  const database = new DatabaseSync(":memory:");
  database.exec("PRAGMA foreign_keys = ON");
  for (const name of readdirSync(MIGRATIONS).sort()) database.exec(readFileSync(join(MIGRATIONS, name), "utf8"));
  const t0 = Date.UTC(2026, 9, 23, 12);
  const addUser = database.prepare(
    "INSERT INTO users(id, identity_key, email, created_at, updated_at) VALUES (?, ?, ?, ?, ?)",
  );
  addUser.run("base-user", "email:base-user@example.test", "base-user@example.test", t0, t0);
  addUser.run("snapshot-user", "email:snapshot-user@example.test", "snapshot-user@example.test", t0, t0);
  const bodies: CreateBody[] = [];
  const boatFetch = async (input: string, init: RequestInit) => {
    const path = new URL(input).pathname.replace("/api/v1", "");
    const method = init.method ?? "GET";
    if (path === "/sandboxes" && method === "POST") {
      const body: CreateBody = JSON.parse(String(init.body));
      bodies.push(body);
      return Response.json({ ok: true, sandbox: { id: `bx_base_${bodies.length}`, state: "running" } });
    }
    const sandboxId = decodeURIComponent(path.split("/")[2] ?? "");
    return Response.json({ ok: true, sandbox: { id: sandboxId, state: "running" } });
  };
  const work: Promise<void>[] = [];
  const service = (bindings: Partial<Omit<HostedServerBindings, "DB">>) =>
    new HostedServerService(
      {
        DB: sqliteD1(database),
        HOSTED_SERVERS_ENABLED: "true",
        HOSTED_SERVERS_ALLOWED_USER_IDS: "*",
        BOAT_API_KEY: "boat-key",
        REMOTE_TICKET_PRIVATE_JWK: JSON.stringify({ d: "base-e2e" }),
        ...bindings,
      },
      { fetch: boatFetch, now: () => t0, schedule: (effect) => work.push(Effect.runPromise(effect)) },
    );
  const list = async (svc: HostedServerService, who: AuthUser) => {
    const result = await Effect.runPromise(svc.list(who));
    await Promise.all(work.splice(0));
    return result;
  };

  // A new account gets the trial, which provisions at once with the base request.
  const base = service({
    HOSTED_SERVER_TEMPLATE: "base",
    HOSTED_SERVER_AUTH_API_URL: "https://api.test.example",
  });
  await list(base, user("base-user"));
  const baseBody = bodies.at(-1);
  check("a base template sends no from", baseBody !== undefined && !("from" in baseBody), baseBody);
  const script = baseBody?.setupScript ?? "";
  check(
    "the base setup script downloads the hosted files of the repository",
    script.includes("raw.githubusercontent.com/DominykASI/whilo-dots/main/scripts/hosting") &&
      script.includes("provision.sh") &&
      script.includes("whilo-hosted-update"),
    script.slice(0, 400),
  );
  check(
    "the base setup script installs the pinned AppImage and the configured account server",
    script.includes("Whilo-0.63.0-x86_64.AppImage") &&
      script.includes("21fb00889c8976208c52c52edf0431eea26140e88d998aa2edcc31431f3752e7") &&
      script.includes("https://api.test.example"),
  );
  check(
    "the base setup script writes the claim env file and starts the service",
    script.includes("OPENBOT_HOSTED_HOST_ID") &&
      script.includes("OPENBOT_HOSTED_CLAIM") &&
      script.includes("whilo.service"),
  );
  check(
    "the base setup script fits the boat limit",
    new TextEncoder().encode(script).length <= 64 * 1024,
    new TextEncoder().encode(script).length,
  );
  check(
    "the base request still sends the claim env",
    baseBody?.env?.OPENBOT_HOSTED_HOST_ID !== undefined &&
      typeof baseBody.env.OPENBOT_HOSTED_CLAIM === "string" &&
      baseBody.env.OPENBOT_HOSTED_CLAIM.length > 0,
    baseBody?.env,
  );

  // A snapshot template keeps the released request: `from` and the template's env handoff.
  const snapshot = service({ HOSTED_SERVER_TEMPLATE: "whilo-server-production-0-63-0" });
  await list(snapshot, user("snapshot-user"));
  const snapshotBody = bodies.at(-1);
  check(
    "a snapshot template still sends from and the template setup script",
    snapshotBody?.from === "whilo-server-production-0-63-0" &&
      snapshotBody.setupScript === "exec /opt/Whilo/hosted/whilo-hosted-env\n",
    snapshotBody,
  );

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
