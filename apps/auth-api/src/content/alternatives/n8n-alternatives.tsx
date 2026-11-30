import { Link } from "@tanstack/solid-router";
import { ArticleFaq } from "../../components/content/ArticleFaq";
import { N8N_ALTERNATIVES_FAQ } from "./faqs";

export function N8nAlternatives() {
  return (
    <>
      <p>
        n8n is the best workflow automation platform ever built for the price — 500+ native nodes, a free self-hosted
        edition, Cloud from €20/mo. The reason to look elsewhere is not that n8n is bad; it is that your job changed.
        When the work needs agents with memory, always-on computers and approvals — not just flows — these are the
        alternatives worth your time.
      </p>

      <h2>n8n's real strength</h2>
      <p>
        Deterministic automation is n8n's home turf: syncs, webhooks, data movement between systems, scheduled jobs you
        fully control. The Community edition is free forever if you self-host, and the node catalog is unmatched. If the
        job is plumbing, alternatives only make sense if the job is agentic — which is exactly the gap this page covers.
      </p>

      <h2>What agents need that workflows don't</h2>
      <ul>
        <li>
          <strong>Persistent memory.</strong> An agent that remembers the project — files touched, decisions made,
          mistakes already corrected — versus a workflow that is stateless per execution.
        </li>
        <li>
          <strong>Always-on computers.</strong> Work that needs a browser, a filesystem and hours of runtime, not a
          session billed by the minute.
        </li>
        <li>
          <strong>Approval gates and audit.</strong> Public actions that wait for a human, and a log of everything the
          agent touched.
        </li>
        <li>
          <strong>Proactive routines.</strong> Agents that wake up on a schedule and do the work, not flows you trigger.
        </li>
      </ul>

      <h2>The list</h2>
      <table>
        <thead>
          <tr>
            <th>Alternative</th>
            <th>Price entry</th>
            <th>What it gives you that n8n doesn't</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Whilo Dots</th>
            <td>Free for personal use; from $10/mo</td>
            <td>Persistent agent workspace: memory, routines, channels, hosted computers, your own models</td>
          </tr>
          <tr>
            <th>Whilo Pets</th>
            <td>$10/mo credits; $39/mo Pro+</td>
            <td>Ready-made marketing employees — zero workflow design</td>
          </tr>
          <tr>
            <th>Relevance AI</th>
            <td>$19/mo + credits</td>
            <td>Composable agent runtime with 2,000+ integrations</td>
          </tr>
          <tr>
            <th>Gumloop</th>
            <td>Free tier → $37/mo</td>
            <td>Visual agent flows with compute billing — closer to n8n's model</td>
          </tr>
          <tr>
            <th>Stay on n8n</th>
            <td>Free self-hosted; €20/mo Cloud</td>
            <td>500+ nodes, deterministic automation, total ownership</td>
          </tr>
        </tbody>
      </table>
      <p>Prices are point-in-time as of November 2026 — verify on each vendor's site before you buy.</p>

      <h2>Hybrid architecture: the recommendation</h2>
      <p>
        Do not fight n8n — route around it. Keep n8n for the deterministic plumbing it was born for: syncs, webhooks,
        data movement. Let <Link to="/app">Whilo agents</Link> do the judgment work — content, replies, tests, reports —
        where a workflow's nondeterminism becomes a maintenance liability and per-execution billing punishes long agent
        loops. n8n moves the data; Whilo employees decide what to do with it. That is the architecture we would build
        ourselves, so it is the one we recommend.
      </p>

      <p>
        See the head-to-head in{" "}
        <Link to="/compare/$slug" params={{ slug: "whilo-vs-n8n" }}>
          Whilo vs n8n
        </Link>
        , the{" "}
        <Link to="/compare/$slug" params={{ slug: "n8n" }}>
          data comparison
        </Link>{" "}
        and{" "}
        <Link to="/alternatives/$slug" params={{ slug: "best-agent-workspace" }}>
          the agent workspace roundup
        </Link>
        .
      </p>

      <ArticleFaq questions={N8N_ALTERNATIVES_FAQ} />

      <h2>Whilo is not for you if…</h2>
      <p>
        …you want 500+ native integrations and a workflow canvas you design node by node, or you need deterministic,
        self-hosted automation where every step is yours to control. n8n wins that outright — keep it for exactly that
        job. Whilo is the answer when the work needs memory, always-on computers and judgment, not just plumbing.
      </p>
      <p>
        Agents, not just workflows — <Link to="/app">start Whilo free</Link> or see <Link to="/pricing">pricing</Link>.
      </p>
    </>
  );
}
