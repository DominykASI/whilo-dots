import { Link } from "@tanstack/solid-router";
import { ArticleFaq } from "../../components/content/ArticleFaq";
import { VS_LINDY_FAQ } from "./faqs";

export function WhiloVsLindy() {
  return (
    <>
      <p>
        Lindy sells a generalist AI assistant at $29.99 per seat. Whilo sells marketing employees — ready-made agents
        that create, publish, reply and report — plus an agent workspace for everything else, from $10/mo with no
        per-seat pricing. This page compares the two honestly: where Lindy is genuinely better, and where the models
        diverge.
      </p>

      <h2>The short version</h2>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Whilo</th>
            <th>Lindy</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Category</th>
            <td>AI marketing employees + agent workspace</td>
            <td>Generalist AI employee platform</td>
          </tr>
          <tr>
            <th>Price entry</th>
            <td>$10/mo credits; $39/mo Pro+</td>
            <td>Free trial ($50 credits) → $29.99/seat/mo</td>
          </tr>
          <tr>
            <th>Pricing model</th>
            <td>Credits + included computers, no per-seat</td>
            <td>Per active seat + shared credit pool</td>
          </tr>
          <tr>
            <th>Out-of-box marketing</th>
            <td>Pets: create, publish to ~27 networks, reply, test</td>
            <td>General skills; marketing is DIY routines</td>
          </tr>
          <tr>
            <th>Best for</th>
            <td>Founders and agencies that need marketing done</td>
            <td>Teams that need a general assistant everywhere</td>
          </tr>
        </tbody>
      </table>
      <p>Prices are point-in-time as of November 2026 — verify on each vendor's pricing page before you buy.</p>

      <h2>What Lindy does well</h2>
      <p>
        Lindy is a polished product with a real onboarding story: about two minutes from signup to a working assistant,
        native Slack and iMessage surfaces, and more than 40 skills for inbox, calendar and general admin work. If your
        company's bottleneck is triage — email that needs answers, meetings that need scheduling, follow-ups that need
        chasing — Lindy is built for exactly that, and it does it well.
      </p>

      <h2>Where Whilo differs</h2>
      <p>
        Whilo starts from a different premise. A <strong>Pet</strong> is a ready-made marketing employee: it keeps your
        brand's voice, data and past campaigns as memory, then runs the loop — create content, publish to the social
        networks you connect, draft replies to comments, run tests and compile the report. Public actions wait for your
        approval by default, and you see the estimated cost before each action.
      </p>
      <p>
        Under the Pets sits <Link to="/app">Whilo Dots</Link>, the agent workspace: persistent agents (Codex, Claude
        Code, Gemini, Grok, OpenCode, Cursor, Cline and ACP agents) with their own workspaces, routines on a schedule,
        shared channels, hosted computers, and your own models and keys. It is local-first — workspaces, conversations
        and files stay on the computer that runs it.
      </p>

      <h2>The full comparison</h2>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Whilo</th>
            <th>Lindy</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Brand memory</th>
            <td>Yes — voice, data and past campaigns per pet</td>
            <td>Assistant memory, not brand-scoped</td>
          </tr>
          <tr>
            <th>Human approval</th>
            <td>Default for public actions (posts, DMs, replies)</td>
            <td>Approval gates configurable</td>
          </tr>
          <tr>
            <th>Own computer per agent</th>
            <td>Yes — dedicated computers included in plans</td>
            <td>Computer use available; hosted environment tiered</td>
          </tr>
          <tr>
            <th>Native channels</th>
            <td>Slack, Discord, Telegram, WhatsApp, GitHub + MCP</td>
            <td>Slack, iMessage, email, browser</td>
          </tr>
          <tr>
            <th>Self-host / own models</th>
            <td>Desktop app free for personal use; BYO models via Dots</td>
            <td>Cloud SaaS</td>
          </tr>
          <tr>
            <th>PT-BR support</th>
            <td>Native</td>
            <td>Limited on lower tiers</td>
          </tr>
        </tbody>
      </table>

      <h2>The pricing math</h2>
      <p>
        Lindy bills per active seat: five people on the Team plan pay $149.95/mo in seats alone, before the shared
        credit pool that every run draws from — and runs can cost 2 to 2,500 credits each. Whilo's Team Pro is $149/mo
        flat: 10 seats, 50,000 credits, computers included. For a single user the gap is smaller — Lindy's $29.99 seat
        vs Whilo's $10/mo credit entry or $39/mo Pro+ — but the seat model scales linearly while Whilo's does not.
      </p>

      <h2>Who should pick which</h2>
      <p>
        Pick Lindy if your bottleneck is inbox, calendar and general admin across the whole company — it is the better
        general assistant and the onboarding is faster. Pick Whilo if your bottleneck is marketing output: content that
        ships, replies that get drafted, campaigns that run on a schedule, on a plan that does not charge per head.
      </p>
      <p>
        Ready to compare the marketing side directly? See{" "}
        <Link to="/compare/$slug" params={{ slug: "lindy" }}>
          the full Whilo vs Lindy data comparison
        </Link>{" "}
        and{" "}
        <Link to="/alternatives/$slug" params={{ slug: "lindy-alternatives" }}>
          other Lindy alternatives
        </Link>
        .
      </p>

      <ArticleFaq questions={VS_LINDY_FAQ} />

      <h2>Whilo is not for you if…</h2>
      <p>
        …you need a general-purpose assistant for the whole company's admin work and rarely touch marketing — Lindy will
        serve you better. Whilo is also not a CRM: its contact surface is a read-only channel and contact list, not a
        pipeline. If you need managed outbound infrastructure or a bespoke agent runtime you will design yourself, look
        at the <Link to="/alternatives">alternatives roundups</Link> instead.
      </p>
      <p>
        Otherwise, <Link to="/app">start at $10/mo</Link> or read the <Link to="/pricing">pricing page</Link> — and see{" "}
        <Link to="/app">Dots</Link> for the agent workspace under the Pets.
      </p>
    </>
  );
}
