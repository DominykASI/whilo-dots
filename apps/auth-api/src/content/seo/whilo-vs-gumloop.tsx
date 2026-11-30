import { Link } from "@tanstack/solid-router";
import { ArticleFaq } from "../../components/content/ArticleFaq";
import { VS_GUMLOOP_FAQ } from "./faqs";

export function WhiloVsGumloop() {
  return (
    <>
      <p>
        Gumloop builds agents as visual flows: blocks you wire together, billed in credits at $0.005 each plus model
        costs at cost, an 8% orchestration fee and 5 credits per compute minute — $37/mo Solo up to $244/mo Team. Whilo
        takes the opposite bet: agents are persistent employees with their own computers, memory and routines, and Whilo
        Pets already do the marketing. Blocks versus employees.
      </p>

      <h2>The short version</h2>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Whilo</th>
            <th>Gumloop</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Category</th>
            <td>AI employees + agent workspace</td>
            <td>Visual agent/flow builder</td>
          </tr>
          <tr>
            <th>Price entry</th>
            <td>$10/mo; $39/mo Pro+</td>
            <td>Free (2k credits) → $37 Solo → $244 Team</td>
          </tr>
          <tr>
            <th>Cost model</th>
            <td>Credits; computers included</td>
            <td>Credits + model at cost + 8% orchestration + 5 credits/min compute</td>
          </tr>
          <tr>
            <th>Persistence</th>
            <td>Persistent agents with memory + routines</td>
            <td>Agents inside flows; Company Brain shared memory</td>
          </tr>
          <tr>
            <th>Marketing readiness</th>
            <td>Pets: marketing employees out of the box</td>
            <td>Build the marketing agent yourself</td>
          </tr>
          <tr>
            <th>Best for</th>
            <td>People who want outcomes, not workflows</td>
            <td>Teams that want to design automations</td>
          </tr>
        </tbody>
      </table>
      <p>Prices are point-in-time as of November 2026 — verify on each vendor's pricing page before you buy.</p>

      <h2>What Gumloop does well</h2>
      <p>
        Gumloop is one of the most honest-priced products in the category: tokens and compute billed at cost, an
        auditable visual flow for every agent, agents that can write reusable skills, and Company Brain for shared
        memory. If your team thinks in workflows and wants to see exactly why an agent did what it did, the visual
        canvas is genuinely good — ops teams especially appreciate it.
      </p>

      <h2>Compute-by-the-minute math</h2>
      <p>
        Gumloop's model is cheap to start and expensive to run long tasks. Computer-use sessions bill at 5 credits per
        minute on top of model costs and the 8% orchestration fee — an hour of browser work is 300 credits, about $1.50,
        before the model even answers. Whilo's plans include dedicated computers, so an agent that works for an hour
        costs the same credits as one that works for a minute. For agents that live on a computer all day, that
        difference compounds fast.
      </p>

      <h2>Worker vs workflow</h2>
      <p>
        A Gumloop agent runs when a flow triggers it. A Whilo Pet is a persistent employee: it keeps brand memory, runs
        on routines you schedule, wakes up without a trigger, and files its work in an action log you approve. The
        question is whether you want to design the automation or hire the outcome. Gumloop is the better canvas; Whilo
        is the better employee.
      </p>

      <h2>Who should pick which</h2>
      <p>
        Pick Gumloop if you want to design automations visually and keep a step-by-step audit trail of every flow. Pick
        Whilo if you want marketing done — content, publishing, replies, reports — without designing a single flow, or
        if you want agents with always-on computers inside plans that do not meter every minute.
      </p>
      <p>
        See the builder side in the{" "}
        <Link to="/alternatives/$slug" params={{ slug: "best-agent-workspace" }}>
          agent workspace roundup
        </Link>{" "}
        and the <Link to="/pricing">pricing page</Link>.
      </p>

      <ArticleFaq questions={VS_GUMLOOP_FAQ} />

      <h2>Whilo is not for you if…</h2>
      <p>
        …you specifically want a visual flow designer with a canvas you can audit block by block, or you need agents
        that exist only inside triggered workflows. Whilo's model is employment, not engineering: agents have jobs,
        memories and schedules, and the "how" is theirs to manage. If designing the machine is the point, Gumloop is the
        better tool.
      </p>
      <p>
        Your agents already have jobs. <Link to="/app">Start at $10/mo</Link> and let them work.
      </p>
    </>
  );
}
