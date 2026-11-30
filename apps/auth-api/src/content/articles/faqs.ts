// The questions each article asks, in one plain module so the article route can
// build FAQPage JSON-LD from the same text the body shows. No JSX here: `head`
// imports this without pulling in the bodies.

import type { LandingQuestion } from "../../lib/landing-faq";

export const AI_EMPLOYEE_PRICING_FAQ: readonly LandingQuestion[] = [
  {
    question: "How much does an AI employee cost per month?",
    answer:
      'Entry points range from $0 (OpenClaw, self-hosted, you pay for models) to $10/month (Whilo credits) to $29.99/seat (Lindy) to $36,000/year (11x). Most "ready to use" options land between $19 and $100/month.',
  },
  {
    question: "Is per-seat or per-credit pricing cheaper?",
    answer:
      "Per-seat is cheaper for heavy individual use; per-credit is cheaper for teams because you pay for work, not headcount. Whilo uses credits with no per-seat fee on individual plans; Team plans bundle seats into flat tiers.",
  },
  {
    question: "What is an AI credit worth?",
    answer:
      "It varies by vendor. On Whilo, one credit works out to roughly $0.011–0.015 of underlying model cost, and the app shows the estimated credit cost before each action runs.",
  },
  {
    question: "Do AI employee subscriptions include the AI model costs?",
    answer:
      "Usually yes in the sticker price, but check the fine print: Gumloop passes model cost through at cost plus an 8% orchestration fee, and Relevance separates actions from vendor credits. Whilo bundles model usage into credits.",
  },
  {
    question: "Are there hidden costs with AI employees?",
    answer:
      "Watch for: computer-use meters, orchestration fees, per-seat minimums, credit overages, and setup labor for DIY platforms. Whilo includes computers in plans and shows estimated vs. actual spend per action.",
  },
  {
    question: "Can I try an AI employee before paying?",
    answer:
      "Whilo offers a short real trial (about 30 minutes of agent work) plus $10 credit packs that don't require a subscription. Lindy offers a free tier with $50 credits for 7 days. Relevance AI and Gumloop both have free tiers.",
  },
];

export const HIRE_AI_SOCIAL_MEDIA_MANAGER_FAQ: readonly LandingQuestion[] = [
  {
    question: "How much does an AI social media manager cost?",
    answer:
      "Whilo starts at $10/month in credits; the Pro+ plan is $39/month with 10,000 credits and 3 always-on computers. Human freelancers run $800–$1,500/month and agencies $1,500–$3,000/month — verify current market rates.",
  },
  {
    question: "Can an AI social media manager reply to comments and DMs?",
    answer:
      "Yes — Whilo Pets handle replies in your brand voice as part of the engagement loop, not just posting. Human approval is the default for public replies until you grant autonomy.",
  },
  {
    question: "Is an AI social media manager better than a scheduler?",
    answer:
      "For anything beyond posting times, yes. Schedulers like Postiz (from $29/month) distribute content you supply. An AI employee produces, publishes, replies, and tests — the full loop. Many Whilo users still run Postiz-style scheduling underneath; the agent decides what goes in the queue.",
  },
  {
    question: "Will AI-generated social content get flagged or suppressed?",
    answer:
      "Platforms punish unedited AI volume, not AI assistance. Whilo pets learn your voice from your real posts and require approval on public actions by default — the output reads like your brand, not a template.",
  },
  {
    question: "Do I need technical skills to use one?",
    answer:
      "No for Pets — onboarding is describing your business in plain language. Whilo Dots is the more technical option for teams that want to assemble custom agents on hosted computers.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Whilo subscriptions are monthly or annual (annual saves ~20%). Credit packs ($10–$1,000) don't auto-renew, so you can also run pay-as-you-go without a subscription.",
  },
];

export const BEST_AI_AGENTS_FAQ: readonly LandingQuestion[] = [
  {
    question: "What is the best AI agent for a small business in 2026?",
    answer:
      "For marketing work, Whilo Pets — ready-made agents that create, publish, reply, and test from $10/month. For general admin, Lindy. For custom builds, Relevance AI or n8n. For zero budget, OpenClaw.",
  },
  {
    question: "How much do AI agents for small business cost?",
    answer:
      "Realistic range is $0 (OpenClaw, self-hosted) to ~$250/month for serious always-on use. Most ready-to-use options cluster at $19–$100/month. Enterprise AI workers start at $1,500/month and go far higher.",
  },
  {
    question: "Are AI agents better than automation tools like Zapier?",
    answer:
      "Different jobs. Automation tools execute fixed steps cheaply; agents handle fuzzy, continuous work like content and community. Most small businesses need both — see our AI employees vs automation tools guide.",
  },
  {
    question: "Do AI agents need technical skills to set up?",
    answer:
      "Whilo Pets, Sintra, and Marblism are designed for non-technical users. Relevance AI, Gumloop, and n8n assume you can think in workflows. OpenClaw assumes you can run a server.",
  },
  {
    question: "Can AI agents replace a marketing hire?",
    answer:
      "They replace the execution layer — posting, replying, testing, reporting — for $39–$149/month versus $2,000+/month for a human or agency. Strategy and taste still benefit from a human in the loop.",
  },
  {
    question: "Which AI agent is best for social media specifically?",
    answer:
      "Whilo Pets, which publish via Postiz rails to 30+ networks, handle replies in your brand voice, and include approval gates. Single-purpose tools like schedulers or AI writers cover only part of the job — details in our hire an AI social media manager guide.",
  },
];

export const AI_EMPLOYEES_VS_AUTOMATION_FAQ: readonly LandingQuestion[] = [
  {
    question: "Is an AI employee the same as an AI agent?",
    answer:
      'In practice, yes — "AI employee" is the product framing for a persistent agent with a role, memory, and routines. "AI agent" is the technical term. The distinction that matters is agent vs. workflow automation.',
  },
  {
    question: "Can n8n replace an AI employee?",
    answer:
      "For deterministic tasks, yes — n8n's AI Agent node can handle simple judgment inside a workflow. But n8n still requires you to build and maintain the flow, and executions are metered per run. It is a tool you operate, not an employee you supervise.",
  },
  {
    question: "Are AI employees more expensive than automation tools?",
    answer:
      "Entry-level, no: Whilo starts at $10/month in credits versus Zapier/Make plans in a similar range — verify current pricing. But agents consume credits per action, so heavy always-on use costs more than a dormant Zap. The fair comparison is agent cost vs. the human hours the work would otherwise take.",
  },
  {
    question: "Do AI employees need human approval?",
    answer:
      'Well-built ones default to approval gates on public actions — posts, DMs, replies — until you grant autonomy. Whilo shows estimated cost before each action and keeps an auditable log. Treat "no approval" agents as a liability, not a feature.',
  },
  {
    question: "What happens when an AI employee makes a mistake?",
    answer:
      "With approval gates, mistakes get caught before publishing. Without them, the damage depends on the action — a bad internal report is recoverable, a bad public reply is not. This is why approval defaults matter more than raw capability.",
  },
  {
    question: "Should a small business use AI employees in 2026?",
    answer:
      "If you have recurring judgment-heavy work — marketing, community, support triage — yes, the economics already work. If your needs are fixed pipelines, stay on automation. Many businesses run both.",
  },
];

export const ARTICLES_FAQS: Readonly<Record<string, readonly LandingQuestion[]>> = {
  "ai-employee-pricing-explained": AI_EMPLOYEE_PRICING_FAQ,
  "hire-ai-social-media-manager": HIRE_AI_SOCIAL_MEDIA_MANAGER_FAQ,
  "best-ai-agents-for-small-business-2026": BEST_AI_AGENTS_FAQ,
  "ai-employees-vs-automation-tools-2026": AI_EMPLOYEES_VS_AUTOMATION_FAQ,
};
