import { Link } from "@tanstack/solid-router";
import { ArticleFaq } from "../../components/content/ArticleFaq";
import { VS_N8N_FAQ } from "./faqs";

export function WhiloVsN8n() {
  return (
    <>
      <p>
        n8n gives you 500+ integrations and an AI Agent node — a workflow platform where you build everything,
        self-hosted free or on Cloud from €20/mo billed per execution. Whilo Dots ships the agent team and their
        computers assembled; Whilo Pets do the marketing with zero setup. The honest answer is that they solve different
        problems — and the best setups use both.
      </p>

      <h2>The short version</h2>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Whilo</th>
            <th>n8n (+ AI Agent node)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Category</th>
            <td>AI employees + agent workspace</td>
            <td>Workflow automation platform</td>
          </tr>
          <tr>
            <th>Price entry</th>
            <td>$10/mo; $39/mo Pro+</td>
            <td>Self-hosted free; Cloud €20/mo (2,500 executions)</td>
          </tr>
          <tr>
            <th>Billing unit</th>
            <td>Credits per unit of agent work</td>
            <td>Executions per workflow run</td>
          </tr>
          <tr>
            <th>Integrations</th>
            <td>8 native connectors + MCP/plugin marketplace</td>
            <td>500+ native nodes</td>
          </tr>
          <tr>
            <th>Agent persistence</th>
            <td>Persistent agents, memory, routines</td>
            <td>Stateless per execution (memory nodes DIY)</td>
          </tr>
          <tr>
            <th>Best for</th>
            <td>Outcomes without a build backlog</td>
            <td>Deterministic automation you want to own</td>
          </tr>
        </tbody>
      </table>
      <p>Prices are point-in-time as of November 2026 — verify on each vendor's pricing page before you buy.</p>

      <h2>What n8n does well</h2>
      <p>
        For deterministic automation, nothing beats n8n's flexibility per dollar: 500+ native nodes, a huge community, a
        genuinely free self-hosted Community edition, and Cloud entry at €20/mo. If you enjoy building automation and
        want to own every workflow, n8n is the right tool — say so plainly, because it is.
      </p>

      <h2>The real cost of DIY</h2>
      <p>
        Every workflow is a maintenance liability. AI agent behavior is nondeterministic, so "it worked once" is not a
        system — you will debug it again when the model, the prompt or the API changes. And n8n bills per execution: a
        chatbot conversation burns executions fast, and a frequent agent loop can outgrow the 2,500-execution Cloud tier
        quickly. Whilo agents are persistent employees with memory and routines — the maintenance is theirs, not yours.
      </p>

      <h2>They can coexist</h2>
      <p>
        The strongest architecture is usually hybrid, and it is worth saying directly: keep n8n for deterministic
        plumbing — syncs, webhooks, data movement between systems — and let Whilo Pets and <Link to="/app">Dots</Link>{" "}
        agents do the judgment work: content, replies, tests, reports. n8n moves the data; Whilo employees decide what
        to do with it.
      </p>

      <h2>Who should pick which</h2>
      <p>
        Pick n8n if the job is deterministic automation you want to own and maintain yourself — it is cheaper and more
        flexible for that. Pick Whilo if the job is agentic work that needs persistence, memory, computers and approvals
        — or marketing outcomes with zero assembly. Many teams end up running both.
      </p>
      <p>
        See the workflow-builder side in the{" "}
        <Link to="/alternatives/$slug" params={{ slug: "n8n-alternatives" }}>
          n8n alternatives roundup
        </Link>{" "}
        and the <Link to="/pricing">pricing page</Link>.
      </p>

      <ArticleFaq questions={VS_N8N_FAQ} />

      <h2>Whilo is not for you if…</h2>
      <p>
        …you want 500+ native integrations and a workflow canvas you design yourself, or you need deterministic,
        self-hosted automation where every step is a node you control. Whilo Dots has 8 native connectors plus an MCP
        marketplace — fewer on paper, but each agent also gets a real computer that can browse and use files, which
        covers a surprising share of what a custom node would do.
      </p>
      <p>
        Keep n8n for plumbing. Hire Whilo for judgment — <Link to="/app">start free</Link>.
      </p>
    </>
  );
}
