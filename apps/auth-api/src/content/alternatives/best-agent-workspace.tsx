import { Link } from "@tanstack/solid-router";
import { ArticleFaq } from "../../components/content/ArticleFaq";
import { BEST_AGENT_WORKSPACE_FAQ } from "./faqs";

export function BestAgentWorkspace() {
  return (
    <>
      <p>
        An agent workspace is not a workflow builder. It is infrastructure where agents have persistent identities —
        their own memory, routines, computers and channels — across restarts and provider switches. This roundup
        compares the platforms that actually do that, plus the builders people confuse them with, and who each one is
        for.
      </p>

      <h2>Define the category</h2>
      <p>
        Three things get called "agent platforms" and they are not interchangeable. A <strong>workflow builder</strong>{" "}
        (n8n, Gumloop) runs agents inside triggered flows — powerful, but the agent does not persist between runs. An{" "}
        <strong>agent framework</strong> (CrewAI and friends) is code you write against. An{" "}
        <strong>agent workspace</strong> gives agents identities that persist: memory, routines, computers, channels and
        approvals. Whilo Dots is a workspace; so is Relevance AI, in a more composable form.
      </p>

      <h2>The list</h2>
      <table>
        <thead>
          <tr>
            <th>Platform</th>
            <th>Persistence model</th>
            <th>Hosting</th>
            <th>Price entry</th>
            <th>BYO models?</th>
            <th>Best for</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Whilo Dots</th>
            <td>Persistent agents; identity, workspace and thread survive provider switches and restarts</td>
            <td>Your computer (local-first) or hosted EU cloud computers</td>
            <td>Free for personal use; from $10/mo</td>
            <td>Yes — your provider plans and keys</td>
            <td>Teams that want agents working, not being built</td>
          </tr>
          <tr>
            <th>Relevance AI</th>
            <td>Composable agents you design as Actions</td>
            <td>Vendor-managed runtime</td>
            <td>$19/mo Pro + credits</td>
            <td>Yes — BYOK headline feature</td>
            <td>Technical teams wanting full composability</td>
          </tr>
          <tr>
            <th>Gumloop</th>
            <td>Agents inside visual flows; Company Brain shared memory</td>
            <td>Vendor-managed; compute billed per minute</td>
            <td>Free tier → $37/mo</td>
            <td>Limited — routes through their model layer</td>
            <td>Teams that think in workflows</td>
          </tr>
          <tr>
            <th>n8n</th>
            <td>Stateless per execution; memory via DIY nodes</td>
            <td>Self-host or n8n Cloud</td>
            <td>Free self-hosted; €20/mo Cloud</td>
            <td>Via nodes you wire</td>
            <td>Deterministic automation you own</td>
          </tr>
          <tr>
            <th>OpenBot (CopilotKit)</th>
            <td>Agent components inside your own app</td>
            <td>Embedded in your product</td>
            <td>Open-source + cloud</td>
            <td>Yes</td>
            <td>Developers embedding agents in products</td>
          </tr>
          <tr>
            <th>OpenClaw</th>
            <td>Single persistent assistant, local state</td>
            <td>Your machine / your VPS</td>
            <td>$0 + model costs</td>
            <td>Yes — model-agnostic</td>
            <td>Hobbyist self-hosters</td>
          </tr>
        </tbody>
      </table>
      <p>Prices are point-in-time as of November 2026 — verify on each vendor's site before you buy.</p>

      <h2>Workspace vs builder, as a column</h2>
      <p>
        The distinction that matters is persistence. In a builder, an "agent" is a configuration that runs when a flow
        triggers it — memory is a node you add, computers are sessions that bill by the minute, and identity resets with
        the run. In a workspace, the agent <em>is</em> the product: it keeps its workspace, its thread and its identity
        when you move it between Codex, Claude and Gemini, and it keeps working while your laptop is closed. Whilo Dots
        was built on exactly that rule — agents outlive their provider.
      </p>

      <h2>The "second brain" framing</h2>
      <p>
        Persistent memory is the feature everyone markets and few deliver honestly. What you actually want is an agent
        that remembers the project, not just the prompt: the files it touched, the decision it made, the mistake it
        already made once. Whilo agents keep a workspace directory, a thread and routines across restarts; Relevance
        keeps memory inside the Actions you design; builders keep whatever nodes you remembered to add. If "second
        brain" means the agent still knows your project next Tuesday, only the workspace model delivers that without
        assembly.
      </p>

      <p>
        See Whilo Dots in the{" "}
        <Link to="/compare/$slug" params={{ slug: "whilo-vs-relevance-ai" }}>
          Relevance AI comparison
        </Link>
        , the{" "}
        <Link to="/compare/$slug" params={{ slug: "whilo-vs-gumloop" }}>
          Gumloop comparison
        </Link>
        , the{" "}
        <Link to="/compare/$slug" params={{ slug: "whilo-vs-n8n" }}>
          n8n comparison
        </Link>{" "}
        and the <Link to="/app">workspace itself</Link>.
      </p>

      <ArticleFaq questions={BEST_AGENT_WORKSPACE_FAQ} />

      <h2>Whilo is not for you if…</h2>
      <p>
        …you need a visual flow canvas, a fully composable runtime you will engineer yourself, or an agent embedded
        inside a product you are shipping. Whilo Dots is a workspace for running a team of agents — it is not a builder,
        a framework or an SDK. If your job is "design the system," pick the builder. If your job is "get the work done,"
        pick the workspace.
      </p>
      <p>
        Whilo Dots is the workspace pick for most teams — <Link to="/app">free for personal use</Link>, commercial from
        $10/mo.
      </p>
    </>
  );
}
