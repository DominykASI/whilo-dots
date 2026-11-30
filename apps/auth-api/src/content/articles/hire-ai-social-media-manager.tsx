import { Link } from "@tanstack/solid-router";
import { ArticleFaq } from "../../components/content/ArticleFaq";
import { HIRE_AI_SOCIAL_MEDIA_MANAGER_FAQ } from "./faqs";

export function HireAiSocialMediaManager() {
  return (
    <>
      <p>
        If you searched "hire an AI social media manager," you probably already tried the alternatives: a scheduler that
        only schedules, an AI writer that produces slop, a $2,000/month agency that needs a briefing call every week.
        This guide covers what hiring an AI social media manager actually looks like in 2026 — what it does, what it
        costs, and how to tell a real employee from a repackaged prompt.
      </p>

      <h2>What "AI social media manager" should mean</h2>
      <p>
        A social media manager's job has three parts: <strong>produce</strong> (write and design content),{" "}
        <strong>distribute</strong> (publish on schedule across platforms), and <strong>engage</strong> (reply to
        comments, DMs, mentions). Most tools on the market cover one or two of those. A scheduler covers distribution. A
        content generator covers production. Almost nothing covers engagement — which is the part that actually builds
        an audience.
      </p>
      <p>
        An AI employee covers all three because it owns the account, not a task. It knows your brand voice, it remembers
        what performed last month, and it works on a routine whether or not you opened the app that day.
      </p>

      <h2>The cost reality</h2>
      <p>Here is what the alternatives cost, verified against vendor pricing in late 2026:</p>
      <table>
        <thead>
          <tr>
            <th>Option</th>
            <th>Price</th>
            <th>What you get</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Human freelancer</th>
            <td>$800–$1,500/mo for ~20h — verify current market rates</td>
            <td>Real judgment; inconsistent availability; you manage them</td>
          </tr>
          <tr>
            <th>Small agency</th>
            <td>$1,500–$3,000/mo</td>
            <td>Strategy + execution; slow feedback loops; shared attention</td>
          </tr>
          <tr>
            <th>Scheduler + AI writer stack</th>
            <td>$50–$200/mo across tools</td>
            <td>Drafts and posting slots; no replies, no strategy, no memory</td>
          </tr>
          <tr>
            <th>Whilo Pets (Pro+)</th>
            <td>$39/mo, 10,000 credits</td>
            <td>A marketing employee: content, publishing, replies, tests</td>
          </tr>
        </tbody>
      </table>
      <p>
        Whilo's entry point is even lower — $10/month buys real credits you can spend on actual agent work, no forced
        subscription. The Pro+ plan at $39/month includes 10,000 credits and 3 always-on computers. Credit packs run
        $10–$1,000 for one-off work.
      </p>
      <p>
        One honest caveat on pricing models: credits are how agents pay for model usage, so a chatty month costs more
        than a quiet one. Whilo shows the estimated cost before each action and the real spend after — you can predict
        your bill instead of discovering it.
      </p>

      <h2>What Whilo's AI social media manager actually does</h2>
      <p>
        Whilo Pets are pre-built marketing employees. You describe your business, the pet builds an initial strategy,
        and within the first week it is publishing. Behind the scenes:
      </p>
      <ul>
        <li>
          <strong>Publishing</strong> runs on Postiz rails covering 30+ social networks — one queue, every platform,
          per-account posting caps so you do not get banned for volume.
        </li>
        <li>
          <strong>Engagement</strong> is the differentiator: the pet replies to comments and DMs in your brand voice,
          learned from your actual posts rather than a generic prompt.
        </li>
        <li>
          <strong>Testing</strong> is continuous. The pet runs creative experiments and feeds results into the next
          batch instead of waiting for your monthly review.
        </li>
        <li>
          <strong>Approval gates</strong> are the default for anything public. Nothing posts without your OK at first;
          after you trust the output, you release what you want automated. Every action lands in an auditable log.
        </li>
      </ul>
      <p>
        For teams that want more control, <Link to="/app">Whilo Dots</Link> is the workspace version: persistent agents
        with their own cloud computers, routines, and connectors — the "build your own team" side of the same platform.
      </p>

      <h2>How to evaluate any "AI social media manager"</h2>
      <p>Before you pay anyone — human or agent — run this checklist:</p>
      <ol>
        <li>
          <strong>Does it reply, or only post?</strong> Posting is table stakes. Replies and community management are
          where audiences are won. If the product can't show you a real reply it sent, keep looking.
        </li>
        <li>
          <strong>Does it remember?</strong> Ask what it knows about your brand from three months ago. If the answer is
          "a prompt you wrote," it has no memory. Whilo pets carry brand memory: voice, data, past campaigns.
        </li>
        <li>
          <strong>What's the approval model?</strong> Public-facing actions need a human gate by default. Anything that
          posts autonomously on day one is a liability.
        </li>
        <li>
          <strong>Can you predict the cost?</strong> Per-seat pricing, opaque credits, and "contact sales" tiers are red
          flags for small budgets. Look for estimated cost before each action.
        </li>
        <li>
          <strong>Does it do more than one platform natively?</strong> Single-channel tools (LinkedIn-only schedulers,
          TikTok-only editors) force you to stitch a stack back together.
        </li>
      </ol>

      <h2>When you should NOT hire one</h2>
      <p>Honesty section, because it converts better than hype:</p>
      <ul>
        <li>
          If your bottleneck is strategy — you don't know what to say — an agent executing your unclear strategy faster
          just produces consistent mediocrity. Fix the strategy first.
        </li>
        <li>
          If you need a bespoke creative direction that only you can articulate, a human contractor still wins on taste.
        </li>
        <li>If your volume is tiny — one post a week — a $10 credit pack on demand beats any subscription.</li>
      </ul>
      <p>
        Platforms are also actively punishing raw AI volume: LinkedIn's 2026 inauthentic-activity enforcement cut reach
        for unedited AI content. An employee that sounds like your brand beats a content farm every time.
      </p>

      <h2>Getting started</h2>
      <p>
        Whilo's Pets take about five minutes to onboard: describe the business, connect your accounts, and the pet
        drafts its initial strategy and starts publishing in week one. The product is live at{" "}
        <Link to="/app">whilo.onerall.com/app</Link>; plans and credit mechanics are on the{" "}
        <Link to="/pricing">pricing page</Link>.
      </p>
      <p>
        Start with the $10 credit entry if you want to test real work before committing. If the pet earns its keep in
        the first week — posts out, replies answered, tests running — the $39 Pro+ plan is where most teams land.
      </p>

      <ArticleFaq questions={HIRE_AI_SOCIAL_MEDIA_MANAGER_FAQ} />
    </>
  );
}
