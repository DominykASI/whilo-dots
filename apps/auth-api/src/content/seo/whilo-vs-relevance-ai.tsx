import { Link } from "@tanstack/solid-router";
import { ArticleFaq } from "../../components/content/ArticleFaq";
import { VS_RELEVANCE_FAQ } from "./faqs";

export function WhiloVsRelevanceAi() {
  return (
    <>
      <p>
        Relevance AI sells the parts of an agent workforce: a builder where you design Actions, wire vendors and compose
        orchestration, billed in actions plus vendor credits from $19/mo. Whilo Dots ships the assembled version — a
        workspace with persistent agents, computers, channels and approvals — and Whilo Pets do the marketing without
        any building at all. Same ambition, opposite altitude.
      </p>

      <h2>The short version</h2>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Whilo</th>
            <th>Relevance AI</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Category</th>
            <td>Agent workspace + ready marketing employees</td>
            <td>DIY agent workforce builder</td>
          </tr>
          <tr>
            <th>Price entry</th>
            <td>$10/mo; $39/mo Pro+</td>
            <td>$19/mo Pro (2,500 actions + $20 vendor credits); Team $234/mo</td>
          </tr>
          <tr>
            <th>Cost model</th>
            <td>Credits incl. model + computer work; estimate shown before each action</td>
            <td>Actions + vendor credits + compute/orchestration fees</td>
          </tr>
          <tr>
            <th>BYOK / own models</th>
            <td>Yes — your keys, your models, your provider plans</td>
            <td>Yes — BYOK is a headline feature</td>
          </tr>
          <tr>
            <th>Best for</th>
            <td>Non-technical founders; technical teams wanting speed</td>
            <td>Technical teams wanting full composability</td>
          </tr>
        </tbody>
      </table>
      <p>Prices are point-in-time as of November 2026 — verify on each vendor's pricing page before you buy.</p>

      <h2>What Relevance does well</h2>
      <p>
        Relevance AI is unusually honest about pricing: actions are separated from vendor credits, bring-your-own-key is
        a headline feature, and model costs pass through at cost. Its 2,000+ native integrations are the deepest in the
        category. If you have engineers who want a composable agent runtime — custom Actions, bespoke orchestration, a
        system you fully own — Relevance is the most transparent way to build it.
      </p>

      <h2>The hidden cost: assembly time</h2>
      <p>
        "Build your own agent workforce" means you design the Actions, wire the vendors, debug the orchestration and
        maintain it when a provider changes. That is a real project, and it repeats for every new workflow. Relevance
        also charges an orchestration and compute layer on top of raw model costs in practice, so the $19/mo entry is
        the floor, not the typical bill. Whilo's counter-offer is that the assembly already happened: agents arrive with
        workspaces, routines, channels and marketing playbooks attached.
      </p>

      <h2>Where Whilo wins</h2>
      <p>
        <Link to="/app">Whilo Dots</Link> gives you the workspace Relevance makes you assemble: persistent agents that
        keep their identity, workspace and conversation across provider switches and restarts, routines on a schedule,
        shared channels, hosted computers, an approval gate on anything public, and an action log you can audit. On top
        of that sit Whilo Pets — ready-made marketing employees that publish, reply and report from day one, with the
        estimated cost of each action shown before it runs.
      </p>

      <h2>Who should pick which</h2>
      <p>
        Pick Relevance AI if you have engineers who want a fully composable runtime and need its integration catalog for
        a bespoke system. Pick Whilo if you want agents doing marketing — or any recurring operational work — without a
        build project, or if you want the same provider flexibility (your ChatGPT, Claude or Google plans, OpenCode's
        free models, any OpenAI-compatible server) inside a workspace that already works.
      </p>
      <p>
        Compare the workspace side in the{" "}
        <Link to="/alternatives/$slug" params={{ slug: "best-agent-workspace" }}>
          agent workspace roundup
        </Link>{" "}
        and the <Link to="/pricing">pricing page</Link>.
      </p>

      <ArticleFaq questions={VS_RELEVANCE_FAQ} />

      <h2>Whilo is not for you if…</h2>
      <p>
        …you need 2,000+ native integrations for a bespoke orchestration layer and have the engineers to maintain it.
        Whilo Dots ships 8 native connectors plus an MCP marketplace — far fewer — and its agents compensate with a real
        computer each: they can browse, use files and call tools a connector never covered. If your architecture demands
        Relevance's composability, use it. If you want outcomes faster, Whilo gets you there without the build.
      </p>
      <p>
        Skip the build. Hire the team — <Link to="/app">start free</Link> or see{" "}
        <Link to="/app">Dots, the agent workspace</Link>.
      </p>
    </>
  );
}
