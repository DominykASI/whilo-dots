import { Link } from "@tanstack/solid-router";
import { ArticleFaq } from "../../components/content/ArticleFaq";
import { VS_OPENCLAW_FAQ } from "./faqs";

export function WhiloVsOpenclaw() {
  return (
    <>
      <p>
        OpenClaw is a free, open-source personal assistant — over 395k GitHub stars, 29 chat channels, model-agnostic,
        your data on your machine. Whilo Dots is the same philosophy at a different altitude: your models, your keys,
        local-first — plus the employment layer of routines, channels, approvals and hosted computers when you do not
        want to run a server. This page says plainly where the free option wins.
      </p>

      <h2>The short version</h2>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Whilo</th>
            <th>OpenClaw</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Category</th>
            <td>Agent workspace + marketing employees</td>
            <td>Open-source personal AI assistant</td>
          </tr>
          <tr>
            <th>Price</th>
            <td>Free for personal use; commercial from ~$10/mo</td>
            <td>$0 (you pay model/API costs only)</td>
          </tr>
          <tr>
            <th>Where it runs</th>
            <td>Your desktop (local-first) or hosted cloud computers</td>
            <td>Your machine / your VPS</td>
          </tr>
          <tr>
            <th>Setup</th>
            <td>Download → sign in → pick a provider</td>
            <td>Self-install, self-configure, self-maintain</td>
          </tr>
          <tr>
            <th>Persistent team memory</th>
            <td>Yes — agents keep memory/routines across restarts</td>
            <td>Local state; single-assistant model</td>
          </tr>
          <tr>
            <th>Best for</th>
            <td>People who want the outcome, not the infra</td>
            <td>Hobbyists/self-hosters who enjoy ops</td>
          </tr>
        </tbody>
      </table>
      <p>Prices are point-in-time as of November 2026 — verify on each project's site before you rely on them.</p>

      <h2>What OpenClaw does well</h2>
      <p>
        For a hobbyist who enjoys operating their own agent infrastructure, OpenClaw is genuinely great: $0, a massive
        community, 29 chat channels including WhatsApp and iMessage, model-agnostic by design, and your data stays local
        by default. If you have the ops appetite and zero budget, it is hard to argue with it — and we will not pretend
        otherwise.
      </p>

      <h2>The ops burden</h2>
      <p>
        "Free" has a line item nobody puts on the pricing page: an always-on machine (a Mac or a VPS you pay for
        anyway), WhatsApp numbers and channel credentials to manage, updates to apply, and prompt-injection hardening
        that OpenClaw's own docs acknowledge is on you. There are no marketing playbooks, no brand memory product, no
        approval workflow for public posts — you build or skip all of it.
      </p>

      <h2>Same philosophy, different altitude</h2>
      <p>
        Both products bet on "your models, your keys," and Whilo keeps that promise: <Link to="/app">Dots</Link> runs
        Codex with your ChatGPT plan, Claude Code with your Claude plan, Gemini, Grok, OpenCode's free models or any
        OpenAI-compatible server, on a desktop app that is free for personal use and local-first by default. What Whilo
        adds is the employment layer: routines that fire on a schedule, channels where agents and people work together,
        approval gates and an audit log on anything public — and hosted cloud computers in the EU when you would rather
        not keep a server on.
      </p>

      <h2>Who should pick which</h2>
      <p>
        Pick OpenClaw for hobby projects, privacy-maximalist setups where you enjoy the ops, or genuinely zero budget.
        Pick Whilo when you want the outcome — a team of agents that does marketing, keeps its memory and asks before it
        posts — without becoming your own sysadmin. The free-for-personal-use desktop app means you can try Whilo with
        the same zero-dollar starting point.
      </p>
      <p>
        Compare the self-hosted side in the{" "}
        <Link to="/alternatives/$slug" params={{ slug: "best-agent-workspace" }}>
          agent workspace roundup
        </Link>{" "}
        and the <Link to="/download">download page</Link>.
      </p>

      <ArticleFaq questions={VS_OPENCLAW_FAQ} />

      <h2>Whilo is not for you if…</h2>
      <p>
        …you want a $0 assistant you operate entirely yourself, with a giant channel list and a community of
        self-hosters. OpenClaw wins that matchup outright. Whilo is for people who want the same local-first, your-keys
        philosophy with the infrastructure and the marketing playbooks already assembled — the team, without the server
        admin work.
      </p>
      <p>
        The team, without the server admin. <Link to="/app">Free for personal use</Link> — commercial plans from $10/mo.
      </p>
    </>
  );
}
