import { Link } from "@tanstack/solid-router";
import { ArticleFaq } from "../../components/content/ArticleFaq";
import { VS_VA_FAQ } from "./faqs";

export function WhiloVsHiringVa() {
  return (
    <>
      <p>
        A part-time virtual assistant costs roughly $400–$800/mo — plus your briefing, QA and follow-up time — and
        sleeps, gets sick and quits. A Whilo Pet costs $39/mo on Pro+, works the recurring marketing loop every day,
        shows its work in an action log, and never needs an NDA because it never holds your passwords. The honest answer
        is a hybrid: the Pet runs the recurring 80%, the human keeps the 20% that needs judgment.
      </p>

      <h2>The short version</h2>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Whilo Pet</th>
            <th>Human VA (part-time)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Cost</th>
            <td>$39/mo (Pro+)</td>
            <td>~$400–$800/mo + your management time</td>
          </tr>
          <tr>
            <th>Availability</th>
            <td>24/7, never sick, never quits</td>
            <td>Business hours, PTO, turnover</td>
          </tr>
          <tr>
            <th>Recurring marketing ops</th>
            <td>Core strength — create, publish, reply, report</td>
            <td>Doable but competes with everything else you assign</td>
          </tr>
          <tr>
            <th>Judgment & nuance</th>
            <td>Improving; approval gates for anything public</td>
            <td>Strong — this is what you pay for</td>
          </tr>
          <tr>
            <th>Management overhead</th>
            <td>Set brand memory once; review the action log</td>
            <td>Briefing, QA, follow-up, HR-ish overhead</td>
          </tr>
          <tr>
            <th>Best for</th>
            <td>The recurring execution layer</td>
            <td>Judgment, relationships, ambiguous work</td>
          </tr>
        </tbody>
      </table>
      <p>Prices are point-in-time as of November 2026 — get real quotes before you compare.</p>

      <h2>What a VA does well</h2>
      <p>
        Say it plainly: judgment, nuance, relationships, handling ambiguous situations, physical-world errands and
        genuine creativity under direction. A VA reads the room, pushes back on a bad brief and knows which client
        matters most this week. If the job needs a human's judgment — or a human's hands — hire a human. An AI employee
        will not replace that, and any tool that claims it will is selling something.
      </p>

      <h2>Where the math breaks</h2>
      <p>
        A part-time VA at $400–$800/mo buys you maybe 20–40 hours of <em>available</em> time — and you still manage,
        brief, QA and chase follow-ups. Turnover resets the relationship every 12–18 months. A Whilo Pet at $39/mo runs
        the recurring loop — content, scheduling, comment replies, reporting — every day, keeps your brand's voice and
        past campaigns as memory, shows the estimated cost before each action, and files everything in an audit log you
        can review. You are not buying hours; you are buying a completed loop.
      </p>

      <h2>Risk framing, both ways</h2>
      <p>
        VA risk: turnover, sick days, keys and passwords walking out the door, work that lives in their head. Whilo
        risk: AI slop — mitigated by brand memory, approval gates on every public action, and an audit log of everything
        it touched. Neither risk is zero. The question is which one you can actually manage.
      </p>

      <h2>The hybrid answer</h2>
      <p>
        Most teams land in the same place: a Whilo Pet runs the recurring 80% — the drafts, the schedule, the replies,
        the reports — and the human, VA or agency, handles the judgment 20%. That is not a cop-out; it is the correct
        org design. The Pet does not get tired of community management at month four, and the human stops burning out on
        work a checklist could describe.
      </p>

      <h2>Who should pick which</h2>
      <p>
        Hire a VA if the work needs judgment, relationships or ambiguous situations — or if you simply want a person.
        Hire a Pet if the work is recurring, documentable and public-facing-with-approval: content, replies, scheduling,
        reporting. The two are complements, and the teams that figure that out first save the most money.
      </p>
      <p>
        See the platform side in the{" "}
        <Link to="/alternatives/$slug" params={{ slug: "best-ai-employees" }}>
          AI employee platforms roundup
        </Link>{" "}
        and the <Link to="/pricing">pricing page</Link>.
      </p>

      <ArticleFaq questions={VS_VA_FAQ} />

      <h2>Whilo is not for you if…</h2>
      <p>
        …the job needs a human's judgment, a relationship or physical presence. A Pet drafts the reply; it does not have
        the conversation. It cannot read a room, negotiate or handle the client who calls crying. For that 20%, keep the
        human — ideally the same human your Pet frees up from the 80%.
      </p>
      <p>
        Run the recurring 80% for $39/mo. Keep your human for the 20% that matters — <Link to="/app">start free</Link>.
      </p>
    </>
  );
}
