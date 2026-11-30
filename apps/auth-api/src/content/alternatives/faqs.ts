// The questions each alternatives page asks, in one plain module so the article
// route can build FAQPage JSON-LD from the same text the body shows. No JSX
// here: `head` imports this without pulling in the bodies.

import type { LandingQuestion } from "../../lib/landing-faq";

export const BEST_AI_EMPLOYEES_FAQ: readonly LandingQuestion[] = [
  {
    question: "What is an AI employee, exactly?",
    answer:
      "An AI employee is a persistent agent with a job, memory and a schedule — not a chatbot you prompt. It keeps context across runs, does recurring work on its own and reports back. Whilo Pets are marketing employees; Whilo Dots agents are general workers you direct.",
  },
  {
    question: "How much do AI employee platforms cost?",
    answer:
      "Entry points range from $0 self-hosted (OpenClaw) to $19–$49/mo for hosted platforms (Relevance AI, Sintra) to $29.99 per seat (Lindy) and $24–$48/mo flat (Marblism, Sintra). Whilo starts at $10/mo for credits and $39/mo for Pro+. Prices are point-in-time — verify before you buy.",
  },
  {
    question: "Are AI employees better than automation tools?",
    answer:
      "For judgment work — content, replies, tests, reports — yes, because they keep memory and adapt. For deterministic plumbing — syncs, webhooks, data movement — a workflow tool like n8n is cheaper and more reliable. The best setups use each for its job.",
  },
  {
    question: "Can I use my own AI subscriptions with Whilo?",
    answer:
      "Yes. Whilo Dots runs the provider tools you already pay for: Codex with your ChatGPT plan, Claude Code with your Claude plan, Gemini with a Google AI plan, plus Grok, Cursor, OpenCode's free models and any OpenAI-compatible server. Whilo adds no charge of its own on top.",
  },
  {
    question: "Is Whilo really free?",
    answer:
      "The desktop app is free for personal use, and its source is on GitHub. Commercial use needs a license, and the hosted plans and credit packs that keep agents running start at $10/mo.",
  },
];

export const BEST_AI_SDR_FAQ: readonly LandingQuestion[] = [
  {
    question: "How much does an AI SDR cost?",
    answer:
      "Enterprise options are expensive: 11x starts around $36k/yr and Artisan's Ava is reported at $1,500–$3,750/mo on annual contracts. Mid-tier tools sit in the $100–$500/mo band. Whilo is not an AI SDR — it is a $39/mo marketing employee for teams whose bottleneck is breadth, not outbound volume.",
  },
  {
    question: "Do I need an AI SDR?",
    answer:
      "Only if your bottleneck is outbound pipeline at scale — enough volume that managed deliverability, enrichment and sequencing earn their price. Most founders and small teams need marketing breadth first: content, social, email, replies. That is what Whilo Pets do.",
  },
  {
    question: "Can Whilo do cold outbound?",
    answer:
      "No — and it does not claim to. Whilo has no enrichment database and no managed mailbox infrastructure. It covers everything around outbound: content that generates inbound, social that stays alive, replies that get drafted and reports that compile themselves.",
  },
  {
    question: "What is the cheapest way to get outbound help?",
    answer:
      "For most small teams, a marketing employee beats an AI SDR on price and scope: Whilo Pro+ is $39/mo and covers the whole marketing loop. If you genuinely need Artisan-level outbound, budget for it — and pilot before you sign an annual contract.",
  },
];

export const BEST_AGENT_WORKSPACE_FAQ: readonly LandingQuestion[] = [
  {
    question: "What is an AI agent workspace?",
    answer:
      "A workspace gives agents persistent identities: each keeps its own directory, memory, routines and channels across restarts and provider switches. It is different from a workflow builder (n8n, Gumloop) where agents exist only inside triggered flows, and from an agent framework you code against.",
  },
  {
    question: "What is the best AI agent workspace in 2026?",
    answer:
      "It depends on the job. Whilo Dots is the pick for people who want persistent agents with hosted computers and marketing playbooks ready. Relevance AI suits technical teams composing custom agents. Gumloop suits workflow designers. n8n suits deterministic automation. OpenClaw suits hobbyist self-hosters.",
  },
  {
    question: "Do agent workspaces keep my data local?",
    answer:
      "Whilo is local-first: workspaces, conversations and files live in a SQLite database on the computer that runs it, and hosted servers are an explicit choice. Agents still send requests to the AI providers you sign in to — that part always uses the network.",
  },
  {
    question: "Can I bring my own models to an agent workspace?",
    answer:
      "Whilo Dots yes: your ChatGPT, Claude or Google plans through the provider tools, OpenCode's free models, or any OpenAI-compatible server including one on your own computer. Relevance AI also offers BYOK. n8n and Gumloop route through their own model layers instead.",
  },
];

export const LINDY_ALTERNATIVES_FAQ: readonly LandingQuestion[] = [
  {
    question: "What is the cheapest Lindy alternative?",
    answer:
      "Whilo starts at $10/mo for credits with no per-seat pricing, and the desktop app is free for personal use. Sintra starts around $48.50/mo flat and Marblism around $24/mo on annual billing. Lindy itself is $29.99 per active seat — the gap grows with every teammate you add.",
  },
  {
    question: "Why do people leave Lindy?",
    answer:
      "The recurring complaints are per-seat pricing at team scale, opaque per-run credit costs, generalist depth that never quite specializes, and English-first support. If your bottleneck is marketing output specifically, a focused tool usually wins.",
  },
  {
    question: "Is there a free Lindy alternative?",
    answer:
      "Whilo's desktop app is free for personal use — commercial use needs a license from $10/mo. OpenClaw is $0 self-hosted but you operate the infrastructure yourself. For a hosted product with real support, expect to pay somewhere in the $10–$50/mo range.",
  },
  {
    question: "When is Lindy still the right choice?",
    answer:
      "When your bottleneck is general assistant work — inbox triage, calendar, follow-ups across the whole company — and you want the fastest onboarding in the category. Lindy is a good general assistant; it is just not a marketing employee.",
  },
];

export const N8N_ALTERNATIVES_FAQ: readonly LandingQuestion[] = [
  {
    question: "What is the best n8n alternative for AI agents?",
    answer:
      "Whilo Dots if you want persistent agents with their own computers, memory and approvals — plus Whilo Pets for ready-made marketing work. Relevance AI if you want a composable agent runtime. Gumloop if you want visual agent flows. Stay on n8n if the job is deterministic automation.",
  },
  {
    question: "Is there a free n8n alternative?",
    answer:
      "n8n's self-hosted Community edition is already free forever — that is its strength. Whilo's desktop app is free for personal use, and hosted plans start at $10/mo. OpenClaw is $0 but self-operated. 'Free' here mostly means 'you host it yourself.'",
  },
  {
    question: "Can I use n8n and Whilo together?",
    answer:
      "Yes — and it is the recommended architecture. Keep n8n for deterministic plumbing: syncs, webhooks, data movement. Let Whilo agents do the judgment work — content, replies, tests, reports — where a workflow's nondeterminism becomes a maintenance liability.",
  },
  {
    question: "Do agent platforms have as many integrations as n8n?",
    answer:
      "No. n8n has 500+ native nodes; Whilo Dots has 8 native connectors plus an MCP marketplace. The difference is that each Whilo agent also gets a real computer that can browse and use files, which covers a lot of what a custom node would.",
  },
];

export const ALTERNATIVES_FAQS: Readonly<Record<string, readonly LandingQuestion[]>> = {
  "best-ai-employees": BEST_AI_EMPLOYEES_FAQ,
  "best-ai-sdr": BEST_AI_SDR_FAQ,
  "best-agent-workspace": BEST_AGENT_WORKSPACE_FAQ,
  "lindy-alternatives": LINDY_ALTERNATIVES_FAQ,
  "n8n-alternatives": N8N_ALTERNATIVES_FAQ,
};
