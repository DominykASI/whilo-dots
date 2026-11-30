import { Link } from "@tanstack/solid-router";
import { ArticleFaq } from "../../components/content/ArticleFaq";
import { VS_ARTISAN_FAQ } from "./faqs";

export function WhiloVsArtisan() {
  return (
    <>
      <p>
        Artisan's Ava is an AI BDR: a managed outbound sales agent with a 250M+ contact database, mailbox infrastructure
        and deliverability tooling, reported at $1,500–$3,750/mo on annual contracts. Whilo is a marketing employee and
        agent workspace from $10/mo — $39/mo for the plan most founders pick. They sit at opposite ends of the budget
        spectrum, and this page is honest about which problems each one actually solves.
      </p>

      <h2>The short version</h2>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Whilo</th>
            <th>Artisan (Ava)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Category</th>
            <td>AI marketing employees + workspace</td>
            <td>AI BDR (outbound sales)</td>
          </tr>
          <tr>
            <th>Price entry</th>
            <td>$10/mo; $39/mo Pro+</td>
            <td>~$1,500–$3,750/mo reported; annual contracts</td>
          </tr>
          <tr>
            <th>Contract</th>
            <td>Monthly, cancel anytime</td>
            <td>Annual</td>
          </tr>
          <tr>
            <th>Scope</th>
            <td>Full marketing: content, social, replies, tests, reporting</td>
            <td>Outbound prospecting → sequencing → meeting booking</td>
          </tr>
          <tr>
            <th>Best for</th>
            <td>Founders, creators, agencies, small teams</td>
            <td>B2B sales orgs with outbound budget</td>
          </tr>
        </tbody>
      </table>
      <p>Prices are point-in-time as of November 2026 — verify on each vendor's site before you buy.</p>

      <h2>What Artisan does well</h2>
      <p>
        Credit where it is due: Ava is a real outbound system, not a chatbot with a CRM connector. It brings a 250M+
        contact database, managed mailboxes with warmup and rotation, deliverability tooling, sequencing and
        human-in-the-loop controls. If you run a B2B outbound motion with budget and pipeline targets, Artisan is one of
        the few products that covers the whole motion end to end.
      </p>

      <h2>The price gap</h2>
      <p>
        Reported Artisan pricing sits around $1,500–$3,750/mo — call it $18k–$45k/yr — on annual contracts, with a
        success-based pilot through Paid.ai. Whilo Pro+ is $39/mo, monthly, cancel anytime: roughly 2% of Artisan's
        entry price. That is not a knock on Artisan — enterprise outbound infrastructure costs what it costs — but it
        does mean the products serve different buyers.
      </p>

      <h2>The scope gap</h2>
      <p>
        Ava does one job: outbound sales. It does not create organic content, run your social channels, lifecycle-email
        your list or compile marketing reports. Whilo Pets cover that whole loop — and <Link to="/app">Whilo Dots</Link>{" "}
        adds a persistent agent workspace for the work around it. If your bottleneck is "someone needs to do all of
        marketing," Artisan does not answer that question at any price.
      </p>

      <h2>A churn signal worth knowing</h2>
      <p>
        In April 2025, TechCrunch reported that first-generation AI SDRs were underwhelming buyers on response rates,
        and Artisan's own CEO publicly acknowledged the gap. Buyers report mixed results since; the category has
        improved, but "AI SDR" remains a bet on outbound volume, not a guarantee of pipeline. Do not sign an annual
        contract without a measured pilot — Artisan offers one for exactly this reason.
      </p>

      <h2>Who should pick which</h2>
      <p>
        Pick Artisan if you run a B2B sales org whose bottleneck is genuinely outbound pipeline at scale and you have
        the budget for managed deliverability infrastructure. Pick Whilo if you are a founder, creator, agency or small
        team whose bottleneck is marketing breadth — the work Artisan never touches.
      </p>
      <p>
        See the numbers side by side in the{" "}
        <Link to="/alternatives/$slug" params={{ slug: "best-ai-sdr" }}>
          AI SDR alternatives roundup
        </Link>{" "}
        and the <Link to="/pricing">Whilo pricing page</Link>.
      </p>

      <ArticleFaq questions={VS_ARTISAN_FAQ} />

      <h2>Whilo is not for you if…</h2>
      <p>
        …you need cold outbound at Artisan's level. Whilo has no enrichment database and no managed mailbox
        infrastructure — it will not book meetings from a purchased list. What it does instead is everything around
        outbound: content that generates inbound, social that stays alive, replies that get drafted, and a workspace
        where agents do the operational work. For most teams that is the bigger gap.
      </p>
      <p>
        Get a marketing employee for $39/mo — not a $36k/yr SDR. <Link to="/app">Start free</Link> and see what ships in
        the first week.
      </p>
    </>
  );
}
