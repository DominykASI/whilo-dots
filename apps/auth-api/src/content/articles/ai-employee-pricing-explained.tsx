import { Link } from "@tanstack/solid-router";
import { ArticleFaq } from "../../components/content/ArticleFaq";
import { AI_EMPLOYEE_PRICING_FAQ } from "./faqs";

export function AiEmployeePricingExplained() {
  return (
    <>
      <p>
        "How much does an AI employee cost?" has no single answer in 2026 because the market settled into four different
        pricing models, and they are not comparable at the sticker price. This guide breaks down each model, anchors it
        to real vendor pricing verified in late 2026, and shows what a predictable bill looks like — including Whilo's
        actual tiers.
      </p>

      <h2>The four pricing models</h2>

      <h3>1. Per-seat subscription</h3>
      <p>You pay per user per month, usually plus credits. This is the classic SaaS model applied to agents.</p>
      <p>
        <strong>Lindy</strong> is the reference: free tier with $50 credits for 7 days, then Team at $29.99 per user per
        month including 3,000 credits, with top-ups at $10 per 1,000 credits. The catch is arithmetic: five team members
        means $149.95/month before any heavy usage, and credits are shared across the pool so one power user can drain
        everyone else's allowance.
      </p>
      <p>
        Per-seat pricing punishes teams. It made sense when software scaled with humans; agents don't need seats, they
        need work.
      </p>

      <h3>2. Credits / consumption</h3>
      <p>
        You buy a bucket of credits; each agent action burns some. This is the most common model and the easiest to get
        wrong.
      </p>
      <p>
        <strong>Whilo</strong> uses this model with published math: credit packs run $10–$1,000 and don't auto-renew.
        Individual plans include monthly credits — $10/month for 2,000 credits up to $249/month for 40,000 — and every
        action shows an estimated cost before it runs and real spend after. One credit works out to roughly $0.011–0.015
        of underlying model cost depending on tier.
      </p>
      <p>
        <strong>Relevance AI</strong> splits actions from vendor credits: Pro at $19/month (2,500 actions plus $20 in
        vendor credits), Team at $234/month. <strong>Gumloop</strong> prices at $37/month for 10,000 credits, where 1
        credit = $0.005 plus an 8% orchestration fee and compute charges.
      </p>
      <p>
        The risk with credits is opacity. Sintra's 250 credits/month sounds generous until you learn what a credit buys.
        Whilo's defense is showing the estimate per action — but any credit system requires you to learn what your
        workload consumes in the first month.
      </p>

      <h3>3. Per-execution / per-outcome</h3>
      <p>You pay per workflow run, per lead, or per result.</p>
      <p>
        <strong>n8n Cloud</strong> charges per execution: €20/month for 2,500 executions, €50 for 10,000, self-hosted
        Business at €667/month. One chatbot message is one execution, which quietly makes conversational agents
        expensive on n8n Cloud. Self-hosting the Community edition is free under the Sustainable Use License.
      </p>
      <p>
        At the enterprise end, <strong>11x</strong> charges from $36,000/year for its digital workers and{" "}
        <strong>Artisan</strong> reports $1,500–$3,750/month for its AI BDR — priced per lead or per outcome with annual
        contracts. Outcome pricing aligns incentives but puts the floor far above what a solopreneur can pay.
      </p>

      <h3>4. Flat-rate "employee" pricing</h3>
      <p>A fixed monthly fee for a named role or set of capabilities.</p>
      <p>
        <strong>Marblism</strong> charges $24/month on annual billing ($44 monthly) for goal-driven AI roles with
        approval gates. <strong>Sintra</strong> lists 12 named "helpers" at $48.50/month ($15.60/month on annual).{" "}
        <strong>Viktor</strong> charges $100/month for 40,000 shared credits as a Slack-native teammate. Flat pricing is
        the easiest to budget — and the easiest to overspend if the included capacity doesn't match your usage.
      </p>

      <h2>Whilo's pricing, itemized</h2>
      <p>Whilo sells credits plus included computers across two product lines sharing one credit pool.</p>
      <p>
        <strong>Individuals:</strong>
      </p>
      <table>
        <thead>
          <tr>
            <th>Plan</th>
            <th>Monthly</th>
            <th>Annual/mo</th>
            <th>Credits/mo</th>
            <th>Agents</th>
            <th>Computers</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Premium</th>
            <td>$10</td>
            <td>$8</td>
            <td>2,000</td>
            <td>5</td>
            <td>1</td>
          </tr>
          <tr>
            <th>Pro+</th>
            <td>$39</td>
            <td>$31</td>
            <td>10,000</td>
            <td>20</td>
            <td>3</td>
          </tr>
          <tr>
            <th>Max</th>
            <td>$99</td>
            <td>$79</td>
            <td>20,000</td>
            <td>40</td>
            <td>6</td>
          </tr>
          <tr>
            <th>Ultra</th>
            <td>$249</td>
            <td>$199</td>
            <td>40,000</td>
            <td>100</td>
            <td>10</td>
          </tr>
        </tbody>
      </table>
      <p>
        <strong>Teams:</strong> Team Pro at $149/month (10 seats, 50,000 credits, 10 computers) and Team Ultra at
        $499/month (25 seats, 150,000 credits, 30 computers). Enterprise is custom. Annual billing saves roughly 20% ("2
        months free").
      </p>
      <p>
        <strong>The trial:</strong> Whilo offers a short real trial — about 30 minutes of actual agent work — before you
        commit. After that, always-on agents need a running server, which means a Whilo Cloud plan or your own
        infrastructure via Dots. Credit packs ($10–$1,000) work without a subscription for occasional use.
      </p>
      <p>
        <strong>What makes the math predictable:</strong> estimated cost shown before each action, real spend logged
        after, credit packs that don't expire on a schedule, and computers included in the plan rather than billed
        separately — a line item competitors either hide or charge extra for.
      </p>

      <h2>How to compare quotes across models</h2>
      <p>Convert everything to cost per completed unit of work:</p>
      <ul>
        <li>Lindy Team for 5 people: $149.95/month seats + credits → divide by tasks completed.</li>
        <li>n8n Cloud Pro: €50/month for 10,000 executions → remember each chatbot message is an execution.</li>
        <li>
          Whilo Pro+: $39/month for 10,000 credits → check the estimated cost per action in the app before you run it.
        </li>
        <li>Artisan/11x: $1,500–$36,000+/year → only comparable if you actually need outbound SDR at that scale.</li>
      </ul>
      <p>
        Then add the hidden costs: setup time (n8n and Relevance are DIY — your hours are the real price), per-seat
        multipliers, credit overage rates, and whether "included" features like computer use or hosted servers carry a
        separate meter.
      </p>

      <h2>The honest summary</h2>
      <ul>
        <li>
          <strong>Cheapest real entry:</strong> Whilo at $10/month in credits, or OpenClaw at $0 if you self-host and
          supply your own model keys — with the caveat that you operate the infrastructure.
        </li>
        <li>
          <strong>Cheapest predictable team plan:</strong> Whilo Team Pro at $149/month flat for 10 seats vs. Lindy's
          $29.99/seat, which hits the same price at 5 seats with less marketing capability.
        </li>
        <li>
          <strong>Most expensive, most specialized:</strong> 11x and Artisan, justified only for companies that need
          dedicated outbound SDR capacity.
        </li>
        <li>
          <strong>Best for builders:</strong> Relevance AI ($19/month) or Gumloop ($37/month) if you want to assemble
          agents yourself; Whilo Dots if you want the assembled workspace with hosted computers.
        </li>
      </ul>
      <p>
        Full plan details are on the <Link to="/pricing">pricing page</Link>. To see the product before spending
        anything, the <Link to="/app-preview">app preview</Link> shows the agent workspace without a signup.
      </p>

      <ArticleFaq questions={AI_EMPLOYEE_PRICING_FAQ} />
    </>
  );
}
