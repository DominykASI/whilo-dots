import { Link } from "@tanstack/solid-router";
import { ArticleFaq } from "../../components/content/ArticleFaq";
import { BEST_AI_SDR_FAQ } from "./faqs";

export function BestAiSdr() {
  return (
    <>
      <p>
        AI SDRs are the most expensive bet in the AI employee category: 11x starts around $36k/yr, Artisan's Ava is
        reported at $1,500–$3,750/mo on annual contracts, and mid-tier tools fill the $100–$500/mo band below them. This
        roundup covers the ladder honestly — including the option most founders never consider: not buying an AI SDR at
        all.
      </p>

      <h2>The price ladder</h2>
      <table>
        <thead>
          <tr>
            <th>Tier</th>
            <th>Examples</th>
            <th>Price (Nov 2026)</th>
            <th>What you get</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Enterprise AI SDR</th>
            <td>11x, Artisan (Ava)</td>
            <td>~$36k/yr; ~$1.5–3.75k/mo reported</td>
            <td>Managed deliverability, enrichment DB, sequencing, human-in-the-loop</td>
          </tr>
          <tr>
            <th>Mid-tier outbound tools</th>
            <td>Several $100–$500/mo platforms</td>
            <td>Verify per vendor</td>
            <td>Sequencing plus enrichment, lighter infrastructure</td>
          </tr>
          <tr>
            <th>The non-SDR option</th>
            <td>Whilo Pets</td>
            <td>$10/mo credits; $39/mo Pro+</td>
            <td>The whole marketing loop — content, social, email, replies, reports</td>
          </tr>
        </tbody>
      </table>
      <p>
        Prices are point-in-time as of November 2026 and marked where unverified — check each vendor before you buy.
        Artisan's figures are reported, not list prices.
      </p>

      <h2>What you're actually buying</h2>
      <p>
        Strip the marketing and an AI SDR is three things: a contact database, mailbox infrastructure that survives spam
        filters, and sequencing logic that decides who gets which message when. If your bottleneck is genuinely outbound
        pipeline at scale — real volume, real deliverability problems — enterprise AI SDRs earn their price. That is a
        small minority of companies, and the category's churn suggests the rest are buying hope.
      </p>

      <h2>The segment they ignore</h2>
      <p>
        Most founders and small teams do not have an outbound problem; they have a marketing-breadth problem. The inbox
        is not the bottleneck — the content, the social presence, the email list, the replies and the reporting are. An
        AI SDR does one job at enterprise prices. <Link to="/app">Whilo Pets</Link> do the whole loop for a fraction: a
        ready-made marketing employee that creates, publishes to ~27 networks, drafts replies behind approval gates and
        compiles the report — from $39/mo, monthly, cancel anytime.
      </p>

      <h2>The honest list</h2>
      <ul>
        <li>
          <strong>11x</strong> — enterprise outbound, from ~$36k/yr. For orgs with pipeline targets and budget.
        </li>
        <li>
          <strong>Artisan (Ava)</strong> — reported $1,500–$3,750/mo, annual contracts, managed deliverability. Real
          product, real price; pilot before you commit.
        </li>
        <li>
          <strong>Mid-tier platforms</strong> — the $100–$500/mo band covers sequencing plus lighter enrichment. Verify
          current pricing per vendor; this category reprices often.
        </li>
        <li>
          <strong>Whilo</strong> — not an AI SDR. A marketing employee for teams whose bottleneck is breadth, not
          outbound volume. $39/mo Pro+ covers content, social, email, replies and reports.
        </li>
      </ul>

      <h2>Decision table</h2>
      <table>
        <thead>
          <tr>
            <th>Your situation</th>
            <th>Consider</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Outbound pipeline at scale, budget for infrastructure</td>
            <td>An enterprise AI SDR — pilot first</td>
          </tr>
          <tr>
            <td>B2B sales team, moderate outbound needs</td>
            <td>Mid-tier outbound tool + a human closer</td>
          </tr>
          <tr>
            <td>Founder/small team, marketing everywhere is thin</td>
            <td>Whilo Pets — the whole loop from $39/mo</td>
          </tr>
          <tr>
            <td>Not sure you need outbound yet</td>
            <td>Fix the marketing loop first; revisit SDR spend after</td>
          </tr>
        </tbody>
      </table>

      <p>
        See the direct comparison in{" "}
        <Link to="/compare/$slug" params={{ slug: "whilo-vs-artisan" }}>
          Whilo vs Artisan
        </Link>{" "}
        and the <Link to="/pricing">pricing page</Link>.
      </p>

      <ArticleFaq questions={BEST_AI_SDR_FAQ} />

      <h2>Whilo is not for you if…</h2>
      <p>
        …you need cold outbound at Artisan's level. Whilo has no enrichment database and no managed mailboxes — it will
        not replace an AI SDR, and it does not claim to. The honest pitch is narrower and more useful: most teams do not
        need an AI SDR yet. They need the marketing loop running, and that is what Whilo sells.
      </p>
      <p>
        Get the whole marketing loop for $39/mo — <Link to="/app">start free</Link>.
      </p>
    </>
  );
}
