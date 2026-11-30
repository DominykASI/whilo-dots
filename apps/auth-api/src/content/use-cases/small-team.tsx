import { Link } from "@tanstack/solid-router";
import { ArticleFaq } from "../../components/content/ArticleFaq";
import { SMALL_TEAM_FAQ } from "./faqs";

export function SmallTeam() {
  return (
    <>
      <p>
        The first marketing hire is $60k+/yr and still cannot be everywhere — and the alternative, a $2k+/mo agency
        retainer, buys attention you do not fully control. Whilo gives a 5–20 person team the output without the
        headcount: Pets run the execution loop, Dots runs the custom agent workflows, and shared channels keep humans
        and agents in the same threads.
      </p>

      <h2>A Tuesday with your team</h2>
      <p>
        Async standup generates itself from agent activity logs — nobody writes the update. Overnight, the Pets execute
        the content calendar: drafts queued, internal reports compiled. Morning — the founder approves the three public
        posts from their phone in two minutes. Meanwhile a Dots data agent flags a metric anomaly in the shared channel,
        raw numbers attached, before standup even starts.
      </p>

      <h2>What the team gets</h2>
      <ul>
        <li>Pets for the core loop: content, publishing, replies, reports — one per brand or workstream.</li>
        <li>
          Dots for custom agents: a data agent pulling metrics, a docs agent maintaining the wiki, whatever the team
          needs.
        </li>
        <li>Shared channels where humans and agents work the same threads — multiplayer by design.</li>
        <li>Approval policies per action type: auto-approve internal reports, gate everything public.</li>
      </ul>

      <h2>The setup</h2>
      <ol>
        <li>Start on Pro+/Max for the core loop; move to Team when multiple people need seats.</li>
        <li>Give each Pet a workstream and its brand memory.</li>
        <li>Set approval policy once: internal auto, public gated.</li>
        <li>Add Dots agents for the workflows the Pets do not cover.</li>
      </ol>

      <h2>What stays human</h2>
      <p>
        Brand voice direction, budget, strategy and final public approvals. The team keeps the layer that compounds —
        judgment — while the agents absorb the layer that repeats. That split is the whole point: not AI replacing the
        team, but the team finally having a marketing function it could never afford to hire.
      </p>

      <h2>Pricing fit</h2>
      <p>
        Team Pro at $149/mo — 10 seats, 50,000 credits, flat — is the sweet spot for a 5–10 person team. Position it as
        a fraction of one hire: the output of a marketing function for less than a week's salary of a junior.
      </p>

      <p>
        See the agency math in{" "}
        <Link to="/use-cases/$slug" params={{ slug: "marketing-agency" }}>
          Whilo for marketing agencies
        </Link>
        , the platform roundup in{" "}
        <Link to="/alternatives/$slug" params={{ slug: "best-ai-employees" }}>
          best AI employee platforms
        </Link>{" "}
        and{" "}
        <Link to="/compare/$slug" params={{ slug: "whilo-vs-n8n" }}>
          Whilo vs n8n
        </Link>
        .
      </p>

      <ArticleFaq questions={SMALL_TEAM_FAQ} />

      <h2>Whilo is not for you if…</h2>
      <p>
        …you need a senior marketer's judgment on every post, or your bottleneck is budget for ads rather than output.
        Agents execute; they do not strategize. For a team that has the strategy and lacks the hands, Whilo is the
        cheapest way to close that gap — and the only one where the "hire" never resigns.
      </p>
      <p>
        The marketing team you don't have to hire — <Link to="/app">start your Team plan</Link>.
      </p>
    </>
  );
}
