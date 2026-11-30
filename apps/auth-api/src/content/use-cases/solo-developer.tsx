import { Link } from "@tanstack/solid-router";
import { ArticleFaq } from "../../components/content/ArticleFaq";
import { SOLO_DEV_FAQ } from "./faqs";

export function SoloDeveloper() {
  return (
    <>
      <p>
        Indie hackers can build in weeks what marketers cannot explain — and then the launch flops from silence, not
        product quality. "Build in public" works but costs the hours you do not have. Whilo closes the gap on both
        sides: Dots wraps the coding agents you already pay for into a persistent workspace, and Pets do the marketing —
        from $10/mo, on models you already own.
      </p>

      <h2>A Tuesday with your Pet</h2>
      <p>
        The morning routine fires: the Pet checks the repo changelog, drafts the launch post and a three-channel
        announcement, and schedules it. You review it in the approval queue over coffee — one yes, and it ships.
        Meanwhile, in the agent workspace, your coding agent picks up yesterday's task and keeps building overnight. You
        ship the product; the marketing does not wait for you to feel inspired.
      </p>

      <h2>What the Pet does</h2>
      <ul>
        <li>Changelog-to-content: turns merged work into launch posts, demo scripts and announcement copy.</li>
        <li>Community replies drafted for approval across connected channels.</li>
        <li>Launch checklists and countdown sequences on a schedule you set.</li>
        <li>Reports from the action log: what shipped, what landed, what to try next.</li>
      </ul>

      <h2>The setup</h2>
      <ol>
        <li>
          Point <Link to="/app">Dots</Link> at the coding agents you already use — Codex with your ChatGPT plan, Claude
          Code with your Claude plan, or OpenCode's free models.
        </li>
        <li>Create a Pet for the project; load the product's voice and roadmap.</li>
        <li>Set the morning routine: changelog check, draft, schedule, approval queue.</li>
        <li>Connect the channels your audience actually lives on.</li>
      </ol>

      <h2>What stays human</h2>
      <p>
        Product decisions, positioning, the final ship/no-ship call. The Pet drafts the announcement; you decide whether
        it is true. Build in public works because it is true — automation does not change that, it just stops costing
        you the evening.
      </p>

      <h2>Pricing fit</h2>
      <p>
        The $10/mo entry genuinely covers a solo dev's marketing loop, and the Dots desktop app is free for personal use
        — a commercial license is only needed once revenue starts. You can run the whole setup near zero until the
        product earns.
      </p>

      <p>
        See the self-hosted side in{" "}
        <Link to="/compare/$slug" params={{ slug: "whilo-vs-openclaw" }}>
          Whilo vs OpenClaw
        </Link>{" "}
        and{" "}
        <Link to="/compare/$slug" params={{ slug: "whilo-vs-relevance-ai" }}>
          Whilo vs Relevance AI
        </Link>
        , plus <Link to="/app">the Dots workspace</Link>.
      </p>

      <ArticleFaq questions={SOLO_DEV_FAQ} />

      <h2>Whilo is not for you if…</h2>
      <p>
        …you do not want to build in public at all — a Pet amplifies a marketing motion, it does not create one. And if
        your bottleneck is purely technical, stay in the editor: Dots is there when the launch needs marketing, not
        before. For the dev who ships silently and wonders why nobody came, it is the missing half of the stack.
      </p>
      <p>
        You automated the code. Now automate the launch — <Link to="/app">start at $10/mo</Link>.
      </p>
    </>
  );
}
