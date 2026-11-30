import { Link } from "@tanstack/solid-router";
import { ArticleFaq } from "../../components/content/ArticleFaq";
import { ECOMMERCE_FAQ } from "./faqs";

export function Ecommerce() {
  return (
    <>
      <p>
        An online store's marketing dies whenever the founder gets busy with ops and fulfillment — posting stops,
        comment sections go unanswered for days, and the launch that was supposed to spike becomes a trickle. A Whilo
        Pet is the marketing department that never clocks out: daily content, comment replies, launch announcements and
        promo tests, across Instagram, TikTok and 20+ networks, from $39/mo.
      </p>

      <h2>A Tuesday with your Pet</h2>
      <p>
        Morning — the Pet turns a slow-moving SKU into a three-post test: a carousel, a reel script and a story,
        scheduled across the connected channels. Afternoon — it drafts replies to the fourteen comments that piled up
        overnight, including the pricing question, which it flags for you instead of answering. Evening — it compiles
        what ran, what got replies and what to test next, and files it in the action log.
      </p>

      <h2>What the Pet does</h2>
      <ul>
        <li>Daily content in the store's voice — product posts, carousels, reel scripts, stories.</li>
        <li>Comment and DM triage: drafts replies for approval, flags buying-intent questions.</li>
        <li>Launch and promo routines: announcement sequences, countdown content, test variations.</li>
        <li>Reports from the action log: what shipped, what got engagement, what to try next.</li>
      </ul>

      <h2>The setup</h2>
      <ol>
        <li>Load the store's brand memory: catalog voice, guidelines, past campaigns, bestsellers.</li>
        <li>Connect the social accounts through the publishing integrations (~27 providers).</li>
        <li>Set routines: daily content, comment triage, launch sequences.</li>
        <li>Keep approval on for anything public — posts, replies, DMs.</li>
      </ol>
      <p>
        For heavier workflows — review mining into content ideas, cross-channel reporting —{" "}
        <Link to="/app">Whilo Dots</Link> adds agents with their own routines and computers.
      </p>

      <h2>What stays human</h2>
      <p>
        Ad spend decisions, supplier and ops calls, discounts, refunds and anything with money or policy behind it — the
        approval gates exist precisely for this. The Pet markets the store; it does not run it.
      </p>

      <h2>Pricing fit</h2>
      <p>
        Pro+ at $39/mo (10k credits, 3 computers) runs the daily loop for a single store. Max at $99/mo covers
        multi-brand operations. You see the estimated cost before each action — no surprise credit burn during a launch
        week.
      </p>

      <p>
        See the creator side in{" "}
        <Link to="/use-cases/$slug" params={{ slug: "infoprodutor" }}>
          Whilo for infoproducers
        </Link>{" "}
        and{" "}
        <Link to="/compare/$slug" params={{ slug: "whilo-vs-chatgpt-agents" }}>
          Whilo vs ChatGPT agents
        </Link>
        .
      </p>

      <ArticleFaq questions={ECOMMERCE_FAQ} />

      <h2>Whilo is not for you if…</h2>
      <p>
        …your store's bottleneck is logistics, pricing or product — marketing that never clocks out cannot fix a broken
        offer. And if you want fully hands-off posting with zero review, look elsewhere: approval gates are the feature,
        not the limitation. For a founder who is the entire marketing department, it is the cheapest hire you will make.
      </p>
      <p>
        Your store's marketing that never clocks out — <Link to="/app">start at $39/mo</Link>.
      </p>
    </>
  );
}
