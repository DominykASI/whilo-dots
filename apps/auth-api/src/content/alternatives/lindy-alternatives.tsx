import { Link } from "@tanstack/solid-router";
import { ArticleFaq } from "../../components/content/ArticleFaq";
import { LINDY_ALTERNATIVES_FAQ } from "./faqs";

export function LindyAlternatives() {
  return (
    <>
      <p>
        People leave Lindy for three recurring reasons: the per-seat math stops working as the team grows, the per-run
        credit costs are hard to predict, and a generalist assistant never quite specializes in the one job you actually
        need done. This page covers the alternatives honestly — including when Lindy is still the right pick.
      </p>

      <h2>Why people leave Lindy</h2>
      <ul>
        <li>
          <strong>Per-seat pricing at team scale.</strong> $29.99 per active seat means five people cost $149.95/mo
          before a single credit is spent — and runs can draw 2 to 2,500 credits each.
        </li>
        <li>
          <strong>Opaque credit costs.</strong> You see the bill after the run, not the estimate before it.
        </li>
        <li>
          <strong>Generalist depth.</strong> Lindy is a good assistant everywhere and a specialist nowhere — marketing
          output stays DIY.
        </li>
        <li>
          <strong>English-first support.</strong> Lower tiers are limited outside English.
        </li>
      </ul>

      <h2>The alternatives</h2>
      <table>
        <thead>
          <tr>
            <th>Alternative</th>
            <th>Price entry</th>
            <th>What it does differently</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Whilo</th>
            <td>$10/mo credits; $39/mo Pro+; no per-seat</td>
            <td>Marketing employees (Pets) that publish and reply, plus an agent workspace on your own models</td>
          </tr>
          <tr>
            <th>Sintra</th>
            <td>~$48.50/mo flat</td>
            <td>Named AI helpers on one subscription — cheaper than seats, less depth per role</td>
          </tr>
          <tr>
            <th>Marblism</th>
            <td>~$24/mo annual</td>
            <td>Goal-driven roles with approval gates — good structure for solopreneurs</td>
          </tr>
          <tr>
            <th>Viktor</th>
            <td>$100/mo</td>
            <td>Slack-native teammate — best if your whole company lives in Slack</td>
          </tr>
          <tr>
            <th>Lindy itself</th>
            <td>$29.99/seat/mo</td>
            <td>Still the fastest general-assistant onboarding in the category</td>
          </tr>
        </tbody>
      </table>
      <p>Prices are point-in-time as of November 2026 — verify on each vendor's site before you buy.</p>

      <h2>The fair case for staying</h2>
      <p>
        If your bottleneck is general admin — inbox triage, calendar, follow-ups across the whole company — Lindy is the
        better product and the onboarding is faster. Switching costs are real: routines have to be rebuilt, accounts
        reconnected, memories re-taught. Move when the job you need done is different from the job Lindy does well, not
        just because the bill is annoying.
      </p>

      <p>
        See the head-to-head in{" "}
        <Link to="/compare/$slug" params={{ slug: "lindy" }}>
          Whilo vs Lindy
        </Link>{" "}
        and{" "}
        <Link to="/compare/$slug" params={{ slug: "whilo-vs-lindy" }}>
          the prose comparison
        </Link>
        , plus{" "}
        <Link to="/alternatives/$slug" params={{ slug: "best-ai-employees" }}>
          the full AI employee roundup
        </Link>
        .
      </p>

      <ArticleFaq questions={LINDY_ALTERNATIVES_FAQ} />

      <h2>Whilo is not for you if…</h2>
      <p>
        …you need a general-purpose assistant for company-wide admin work and Slack/iMessage-native reach above all
        else. Lindy wins that matchup. Whilo is the switch when your bottleneck is marketing output — content that
        ships, replies that get drafted, campaigns on a schedule — on a flat plan instead of per-seat math.
      </p>
      <p>
        Ditch the per-seat math — <Link to="/app">start Whilo at $10/mo</Link> or see the{" "}
        <Link to="/pricing">pricing page</Link>.
      </p>
    </>
  );
}
