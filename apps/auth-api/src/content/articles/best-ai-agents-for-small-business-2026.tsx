import { Link } from "@tanstack/solid-router";
import { ArticleFaq } from "../../components/content/ArticleFaq";
import { BEST_AI_AGENTS_FAQ } from "./faqs";

export function BestAiAgentsForSmallBusiness() {
  return (
    <>
      <p>
        The "AI agent" market in 2026 splits into four categories that get confused constantly: general AI assistants,
        single-function AI workers, DIY agent builders, and pre-built business employees. This list covers the real
        options for a small business — solopreneur, creator, or agency under ~10 people — with pricing verified against
        vendor pages in late 2026.
      </p>
      <p>Before the list, the evaluation criteria — because "best" depends entirely on which of these you need:</p>
      <ol>
        <li>
          <strong>Ready vs. assembled.</strong> Does it work on day one, or do you build the workflow first?
        </li>
        <li>
          <strong>Function depth.</strong> A general assistant that triages your inbox is not a marketer. Match the
          agent to the job.
        </li>
        <li>
          <strong>Price predictability.</strong> Per-seat, credits, and per-execution models produce very different
          bills for the same work.
        </li>
        <li>
          <strong>Approval and audit.</strong> Anything touching customers publicly needs a human gate and a log.
        </li>
      </ol>

      <h2>1. Whilo — best for founders who want marketing done, not tools</h2>
      <p>
        Whilo is the growth operating system where AI agents execute marketing: create content, publish to 30+ social
        networks, reply to customers, run tests, and report — with human approval on public actions by default.
      </p>
      <p>
        Two products share one credit pool. <strong>Pets</strong> are ready-made marketing employees starting at
        $10/month in credits; the Pro+ plan is $39/month with 10,000 credits and 3 always-on computers.{" "}
        <strong>Dots</strong> is the agentic workspace for teams that want to assemble their own agents on hosted cloud
        computers.
      </p>
      <p>
        <strong>Best for:</strong> solopreneurs, creators, and small agencies whose bottleneck is marketing output.
        <br />
        <strong>Honest weakness:</strong> younger product, smaller integration catalog than n8n, credit-based pricing
        takes a month to calibrate.
        <br />
        <strong>Price:</strong> from $10/month.
      </p>

      <h2>2. Lindy — best general-purpose AI employee</h2>
      <p>
        Lindy positions itself as an AI employee for your whole team: Slack/iMessage/email native, 40+ skills, scheduled
        routines, computer use. Free tier with $50 credits for 7 days, then $29.99 per user per month.
      </p>
      <p>
        <strong>Best for:</strong> inbox triage, calendar management, and general admin across a small team.
        <br />
        <strong>Honest weakness:</strong> per-seat pricing ($150/month for five people before credits), generalist
        rather than marketing specialist, credit costs per task can be opaque.
        <br />
        <strong>Price:</strong> $29.99/seat/month.
      </p>

      <h2>3. Sintra — best budget "AI employees" framing</h2>
      <p>
        Sintra sells 12 named AI helpers covering social, ads, email, and ecommerce at $48.50/month ($15.60/month on
        annual billing) with 250 credits per month.
      </p>
      <p>
        <strong>Best for:</strong> price-sensitive buyers who want the "hire AI employees" concept at the lowest
        commitment.
        <br />
        <strong>Honest weakness:</strong> helpers are task templates more than persistent agents; 250 credits/month runs
        out fast; limited community/reply depth.
        <br />
        <strong>Price:</strong> $15.60–$48.50/month.
      </p>

      <h2>4. Relevance AI — best for technical teams assembling agents</h2>
      <p>
        Relevance AI is a workforce builder: Actions define what agents do, vendor credits pass through model costs, and
        the Team tier ($234/month) adds A/B testing and 7,000 actions. Pro starts at $19/month.
      </p>
      <p>
        <strong>Best for:</strong> technical teams that want to compose custom agent workflows with BYOK and 2,000+
        integrations.
        <br />
        <strong>Honest weakness:</strong> it is a construction platform, not an employee — you assemble the marketing
        capability yourself, and the two-part pricing (actions + credits) makes real costs hard to predict.
        <br />
        <strong>Price:</strong> $19–$234/month.
      </p>

      <h2>5. Gumloop — best visual agent workflows with honest pricing</h2>
      <p>
        Gumloop builds agents as visual node flows with a "Company Brain" knowledge layer. Pricing is unusually
        transparent: $37/month for 10,000 credits, model costs passed through at cost plus an 8% orchestration fee.
      </p>
      <p>
        <strong>Best for:</strong> operators who want auditable agent flows and predictable model pricing.
        <br />
        <strong>Honest weakness:</strong> still workflow automation, not a persistent employee — compute is metered per
        minute, which punishes long-running tasks.
        <br />
        <strong>Price:</strong> free tier, then $37/month.
      </p>

      <h2>6. n8n — best for DIY automation plus AI nodes</h2>
      <p>
        n8n is the automation platform that became an agent toolkit: 500+ integrations, an AI Agent node, MCP support,
        and a free self-hosted Community edition. Cloud starts at €20/month for 2,500 executions.
      </p>
      <p>
        <strong>Best for:</strong> technical founders who want maximum control and the largest connector catalog, or who
        need self-hosting for data residency.
        <br />
        <strong>Honest weakness:</strong> you build everything; each chatbot message counts as an execution; AI is a
        feature inside workflows, not a product.
        <br />
        <strong>Price:</strong> $0 self-hosted, €20+/month cloud.
      </p>

      <h2>7. OpenClaw — best free option for hobbyists</h2>
      <p>
        OpenClaw is the open-source personal assistant with 395k+ GitHub stars: runs on your machine, works across 29
        chat channels, model-agnostic, $0 with no paid tier — you pay only for model API access.
      </p>
      <p>
        <strong>Best for:</strong> hobbyists and privacy-focused users who enjoy operating their own infrastructure.
        <br />
        <strong>Honest weakness:</strong> a personal assistant, not a marketing workforce — no publishing rails, no CRM,
        no brand memory; prompt-injection risks are acknowledged upstream; zero onboarding for non-technical users.
        <br />
        <strong>Price:</strong> $0 + model costs.
      </p>

      <h2>Quick-pick table</h2>
      <table>
        <thead>
          <tr>
            <th>If you are…</th>
            <th>Pick</th>
            <th>Why</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Founder who wants marketing done for them</td>
            <td>Whilo Pets</td>
            <td>$39/month Pro+, full execute loop, approval gates</td>
          </tr>
          <tr>
            <td>Team needing a general assistant</td>
            <td>Lindy</td>
            <td>Slack-native, fast onboarding, 40+ skills</td>
          </tr>
          <tr>
            <td>Most price-sensitive buyer</td>
            <td>Sintra or Whilo $10 credits</td>
            <td>Lowest real entry cost</td>
          </tr>
          <tr>
            <td>Technical team building custom agents</td>
            <td>Relevance AI or Whilo Dots</td>
            <td>Assembly platform vs. pre-assembled workspace</td>
          </tr>
          <tr>
            <td>Automation-first shop</td>
            <td>n8n</td>
            <td>Free self-host, 500+ integrations</td>
          </tr>
          <tr>
            <td>Hobbyist on a zero budget</td>
            <td>OpenClaw</td>
            <td>Free, your hardware, your keys</td>
          </tr>
        </tbody>
      </table>

      <h2>What to ignore in this category</h2>
      <ul>
        <li>
          <strong>Enterprise AI workers</strong> (11x at $36,000/year, Artisan at $1,500–$3,750/month reported) solve
          outbound SDR at company scale — overkill and overpriced for a small business unless outbound is your entire
          motion.
        </li>
        <li>
          <strong>"AI employee" wrappers</strong> that are one prompt template with a subscription. The checklist from
          the{" "}
          <Link to="/articles/$slug" params={{ slug: "hire-ai-social-media-manager" }}>
            AI social media manager guide
          </Link>{" "}
          applies to any vendor: does it reply, does it remember, what's the approval model, can you predict the cost.
        </li>
      </ul>

      <ArticleFaq questions={BEST_AI_AGENTS_FAQ} />
    </>
  );
}
