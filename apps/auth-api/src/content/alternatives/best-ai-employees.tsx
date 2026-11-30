import { Link } from "@tanstack/solid-router";
import { ArticleFaq } from "../../components/content/ArticleFaq";
import { BEST_AI_EMPLOYEES_FAQ } from "./faqs";

export function BestAiEmployees() {
  return (
    <>
      <p>
        "AI employee" now covers four different products wearing the same job title: general assistants you direct
        (Lindy, Sintra, Marblism, Whilo Pets), one-job workers (11x, Artisan), agent workspaces you assemble (Relevance
        AI, Gumloop, n8n, Whilo Dots), and open-source projects you operate yourself (OpenClaw). This roundup names who
        each one is actually for — Whilo included, honestly.
      </p>

      <h2>How the category split</h2>
      <p>
        The taxonomy matters more than the logo. A <strong>general AI employee</strong> is a persistent assistant with
        skills you assign. A <strong>one-job worker</strong> does a single function deeply — outbound sales, for
        example. An <strong>agent workspace</strong> is infrastructure: persistent agents, memory, computers and
        channels that you or the vendor configure. An <strong>open-source assistant</strong> is the same idea at $0,
        with your labor as the price. Whilo straddles two of these: Pets are ready-made marketing employees, and Dots is
        the agent workspace.
      </p>

      <h2>The list</h2>
      <table>
        <thead>
          <tr>
            <th>Platform</th>
            <th>Price entry</th>
            <th>Best for</th>
            <th>Honest weakness</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Whilo</th>
            <td>$10/mo credits; $39/mo Pro+; Team $149/mo</td>
            <td>Founders and agencies that want marketing done, plus an agent workspace for everything else</td>
            <td>Younger product; smaller integration catalog than n8n</td>
          </tr>
          <tr>
            <th>Lindy</th>
            <td>$29.99/seat/mo</td>
            <td>General assistant work across inbox, calendar and chat</td>
            <td>Per-seat pricing; generalist, not a marketer</td>
          </tr>
          <tr>
            <th>Sintra</th>
            <td>~$48.50/mo</td>
            <td>Cheap "AI employees" with named helpers</td>
            <td>Less depth per role</td>
          </tr>
          <tr>
            <th>Marblism</th>
            <td>~$24/mo annual</td>
            <td>Solopreneurs who want goal-driven roles with approvals</td>
            <td>Marketing depth is limited</td>
          </tr>
          <tr>
            <th>Viktor</th>
            <td>$100/mo</td>
            <td>Slack-centric teams</td>
            <td>Price for what it does</td>
          </tr>
          <tr>
            <th>Relevance AI</th>
            <td>$19–$234/mo</td>
            <td>Technical teams composing custom agents</td>
            <td>DIY assembly is the product</td>
          </tr>
          <tr>
            <th>OpenClaw</th>
            <td>$0 self-hosted</td>
            <td>Hobbyists who enjoy running their own infra</td>
            <td>You operate everything</td>
          </tr>
        </tbody>
      </table>
      <p>Prices are point-in-time as of November 2026 — verify on each vendor's site before you buy.</p>

      <h2>Quick picks</h2>
      <table>
        <thead>
          <tr>
            <th>If you are…</th>
            <th>Pick…</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>A non-technical founder who needs marketing done</td>
            <td>Whilo Pets — ready-made marketing employees from $10/mo</td>
          </tr>
          <tr>
            <td>A team that needs a general assistant everywhere</td>
            <td>Lindy — best onboarding, per-seat pricing</td>
          </tr>
          <tr>
            <td>A builder who wants a composable agent runtime</td>
            <td>Relevance AI or n8n — you design the system</td>
          </tr>
          <tr>
            <td>A hobbyist with zero budget and ops patience</td>
            <td>OpenClaw — free, self-hosted, your problem</td>
          </tr>
        </tbody>
      </table>

      <h2>Pricing reality check</h2>
      <p>
        Watch the unit, not the sticker. Lindy charges per active seat — five people is $149.95/mo before credits.
        Sintra and Marblism charge flat subscriptions with named roles. Relevance bills in actions plus vendor credits
        plus orchestration. Whilo charges credits with computers included, no per-seat — Team Pro is $149/mo flat for 10
        seats and 50,000 credits. "From $X/mo" means different things on each of these pages; the unit is what matters.
      </p>

      <p>
        Deeper dives:{" "}
        <Link to="/compare/$slug" params={{ slug: "lindy" }}>
          Whilo vs Lindy
        </Link>
        ,{" "}
        <Link to="/alternatives/$slug" params={{ slug: "lindy-alternatives" }}>
          Lindy alternatives
        </Link>
        ,{" "}
        <Link to="/alternatives/$slug" params={{ slug: "best-agent-workspace" }}>
          agent workspaces
        </Link>
        , and the{" "}
        <Link to="/compare/$slug" params={{ slug: "best-ai-agent-apps" }}>
          19-app comparison
        </Link>
        .
      </p>

      <ArticleFaq questions={BEST_AI_EMPLOYEES_FAQ} />

      <h2>Whilo is not for you if…</h2>
      <p>
        …you need a general assistant for company-wide admin, a deeply specialized outbound SDR, or a fully composable
        agent runtime you will design yourself. Whilo is the pick when the job is marketing done — or agent work without
        a build project.
      </p>
      <p>
        Whilo is one entry on this list, not the answer to every job. If it fits yours,{" "}
        <Link to="/app">start at $10/mo</Link>; if not, the links above point at the tools that might.
      </p>
    </>
  );
}
