import { Link } from "@tanstack/solid-router";
import { ArticleFaq } from "../../components/content/ArticleFaq";
import { INFOPRODUTOR_FAQ } from "./faqs";

export function Infoprodutor() {
  return (
    <>
      <p>
        Creators spend two to three times longer marketing than creating — and the calendar makes it worse: launches are
        feast-or-famine, and the audience goes quiet between them. A Whilo Pet trained on your voice and past launches
        keeps the machine warm: repurposed content across platforms, comment triage, launch sequences and buying-intent
        signals, from $39/mo.
      </p>

      <h2>A Tuesday with your Pet</h2>
      <p>
        Yesterday's podcast goes up today: the Pet turns it into a reel script, an X thread and three email subject
        lines, all in your voice. It drafts the launch-week story sequence and queues it behind your approval. Then it
        summarizes the week's comments — which ones signal buying intent, which ones are just noise — so you know where
        to spend your actual attention.
      </p>

      <h2>What the Pet does</h2>
      <ul>
        <li>Repurposing routines: long-form becomes clips, carousels, threads and email subjects on a schedule.</li>
        <li>Comment and community triage with intent signals — what deserves your reply.</li>
        <li>Launch sequences: countdown content, teaser posts, announcement drafts — all behind approval.</li>
        <li>Audience warmth between launches, so the next open does not start from zero.</li>
      </ul>

      <h2>The setup</h2>
      <ol>
        <li>Train the Pet on your voice: past launches, brand data, the offers you actually sell.</li>
        <li>Set repurposing and engagement routines around your content calendar.</li>
        <li>
          For serious creators, add a dedicated launch agent in <Link to="/app">Whilo Dots</Link> with its own routines.
        </li>
        <li>Keep approval on for public posts — the Pet markets you, it does not clone you.</li>
      </ol>

      <h2>What stays human</h2>
      <p>
        The content itself, the offer, the community's soul. Platforms are suppressing mass AI content, and Whilo does
        not promise viral reach or guaranteed sales — the honest pitch is consistency. You create; the Pet makes sure
        the world hears about it every day, not twice a month.
      </p>

      <h2>Pricing fit</h2>
      <p>
        Pro+ at $39/mo covers a single creator's daily loop. Ultra at $249/mo fits creators running continuous launches,
        multiple funnels or a small team — the Pet scales with the calendar, not your headcount.
      </p>

      <p>
        See the store side in{" "}
        <Link to="/use-cases/$slug" params={{ slug: "ecommerce" }}>
          Whilo for e-commerce
        </Link>{" "}
        and{" "}
        <Link to="/compare/$slug" params={{ slug: "whilo-vs-hiring-a-virtual-assistant" }}>
          Whilo vs hiring a VA
        </Link>
        .
      </p>

      <ArticleFaq questions={INFOPRODUTOR_FAQ} />

      <h2>Whilo is not for you if…</h2>
      <p>
        …you want guaranteed virality or hands-off posting with zero review. Neither exists — platforms suppress mass AI
        content and approval gates are the default for a reason. What exists: a consistent marketing machine that
        handles the 2–3x time tax so you can go back to creating the thing people actually buy.
      </p>
      <p>
        Create once. Market everywhere — <Link to="/app">start at $39/mo</Link>.
      </p>
    </>
  );
}
