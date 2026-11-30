// The questions each "whilo-vs-*" comparison asks, in one plain module so the
// article route can build FAQPage JSON-LD from the same text the body shows.
// No JSX here: `head` imports this without pulling in the bodies.

import type { LandingQuestion } from "../../lib/landing-faq";

export const VS_LINDY_FAQ: readonly LandingQuestion[] = [
  {
    question: "Is Whilo cheaper than Lindy?",
    answer:
      "For a team, usually yes. Lindy bills $29.99 per active seat plus a shared credit pool, so five people pay $149.95/mo before credits. Whilo's Team Pro is $149/mo flat with 10 seats and 50,000 credits included, and single users start at $10/mo.",
  },
  {
    question: "Does Whilo do what Lindy does?",
    answer:
      "Partly. Both run agents that can use connected apps. Lindy is stronger as a general assistant across inbox, calendar and chat. Whilo focuses on marketing execution — creating, publishing, replying and reporting — plus an agent workspace for coding and operations work.",
  },
  {
    question: "Can I migrate from Lindy?",
    answer:
      "There is no one-click import. You rebuild the routines that matter as Whilo routines or Pet campaigns, reconnect the same social and chat accounts, and keep the brand memory in the Pet's settings. Most teams move one workflow at a time.",
  },
  {
    question: "Does Whilo have a Slack integration?",
    answer:
      "Yes. Agents answer in Slack, Discord and Telegram through Whilo's channels, and a routine can post its results to a channel. You can connect more than one Slack workspace.",
  },
  {
    question: "Is Whilo open source?",
    answer:
      "The Whilo desktop app is free for personal use and its source is on GitHub. Commercial use needs a license, and hosted servers and credit plans are paid.",
  },
];

export const VS_ARTISAN_FAQ: readonly LandingQuestion[] = [
  {
    question: "Is Whilo a cheaper Artisan alternative?",
    answer:
      "For most founders, yes — but they solve different problems. Artisan's Ava is an outbound sales agent with a 250M+ contact database and managed deliverability, reported at $1,500–$3,750/mo on annual contracts. Whilo Pro+ is $39/mo and covers the whole marketing loop, not cold outbound at Artisan's scale.",
  },
  {
    question: "Does Whilo do cold outbound like Artisan?",
    answer:
      "No — and it does not pretend to. Whilo has no enrichment database and no managed mailbox infrastructure. If your bottleneck is outbound pipeline at scale, an AI SDR earns its price. If your bottleneck is marketing breadth, Whilo covers more for far less.",
  },
  {
    question: "What does Artisan cost, really?",
    answer:
      "Reported pricing is roughly $1,500–$3,750/mo with annual contracts, plus a success-based pilot through Paid.ai. Prices are point-in-time — verify on artisan.co before you buy. Whilo publishes its plans openly: $10/mo entry, $39/mo Pro+, monthly, cancel anytime.",
  },
  {
    question: "Can Whilo and Artisan work together?",
    answer:
      "They can. A team with an outbound motion could keep Ava for pipeline and use Whilo Pets for everything Ava does not touch: organic content, social publishing, lifecycle email and reporting.",
  },
];

export const VS_RELEVANCE_FAQ: readonly LandingQuestion[] = [
  {
    question: "Is Relevance AI or Whilo easier to start?",
    answer:
      "Whilo, for marketing outcomes. Relevance AI is a composable builder: you design Actions, wire vendors and debug orchestration before the first agent runs. Whilo Pets publish in the first week, and Whilo Dots gives technical teams a workspace with agents, computers and approvals already assembled.",
  },
  {
    question: "Is Relevance AI cheaper than Whilo?",
    answer:
      "On paper, its Pro plan starts at $19/mo — but that buys 2,500 actions plus $20 of vendor credits, and compute and orchestration fees stack on top of model costs. Whilo's $39/mo Pro+ includes credits and computers, with the estimated cost of each action shown before it runs.",
  },
  {
    question: "Can I bring my own models to Whilo?",
    answer:
      "Yes. Whilo Dots runs the provider tools you already use — Codex with your ChatGPT plan, Claude Code with your Claude plan, Gemini with your Google AI plan, plus OpenCode's free models and any OpenAI-compatible server. You choose the provider and model per agent.",
  },
  {
    question: "When should I pick Relevance AI over Whilo?",
    answer:
      "When you have engineers who want a fully composable agent runtime and need its 2,000+ native integrations for a bespoke system. Whilo wins when you want agents doing marketing without a build project.",
  },
];

export const VS_GUMLOOP_FAQ: readonly LandingQuestion[] = [
  {
    question: "Is Gumloop cheaper than Whilo?",
    answer:
      "Gumloop's entry is cheap — a free tier with 2,000 credits, then $37/mo Solo — but it bills compute per session-minute (5 credits/min) plus an 8% orchestration fee on model costs. Long computer-use tasks get expensive. Whilo includes dedicated computers in its plans from $10/mo.",
  },
  {
    question: "Do Gumloop agents persist like Whilo's?",
    answer:
      "Gumloop agents live inside flows and share memory through Company Brain. Whilo agents are persistent employees: they keep their workspace, routines and brand memory across restarts and provider switches, and they wake up on a schedule without a flow triggering them.",
  },
  {
    question: "Which is better for marketing work?",
    answer:
      "Whilo Pets, for most teams. They are ready-made marketing employees that create, publish, reply and report — no flow to design. Gumloop is better when you want to design the automation yourself and keep a visual audit trail of every step.",
  },
  {
    question: "Can I audit what a Whilo agent did?",
    answer:
      "Yes. Every action lands in the agent's log, and public actions — posts, DMs, replies — wait for your approval by default. You can review the estimated cost before each action runs.",
  },
];

export const VS_N8N_FAQ: readonly LandingQuestion[] = [
  {
    question: "Should I replace n8n with Whilo?",
    answer:
      "Probably not — and Whilo does not ask you to. Keep n8n for deterministic plumbing: syncs, webhooks, data movement. Let Whilo Pets and Dots do the judgment work — content, replies, tests, reports — where a workflow's nondeterminism becomes a maintenance liability.",
  },
  {
    question: "Is Whilo cheaper than n8n Cloud?",
    answer:
      "n8n Cloud starts at €20/mo for 2,500 executions; self-hosted Community is free forever. Whilo starts at $10/mo. They are not the same product, so compare the job: executions you maintain versus agents that do marketing without a build backlog.",
  },
  {
    question: "Does Whilo have as many integrations as n8n?",
    answer:
      "No. n8n has 500+ native nodes. Whilo Dots has 8 native connectors plus an MCP marketplace of curated plugins — fewer, but each agent also gets a real computer that can use the web and your files, which covers a lot of what a custom node would.",
  },
  {
    question: "Can Whilo agents run on a schedule like n8n workflows?",
    answer:
      "Yes. Routines give an agent a schedule: one instruction and the times to run it. The work lands in the agent's own thread, so the result arrives with its context already attached.",
  },
];

export const VS_CHATGPT_AGENTS_FAQ: readonly LandingQuestion[] = [
  {
    question: "Can Whilo use GPT models?",
    answer:
      "Yes. Whilo Dots runs Codex agents signed in with your ChatGPT plan, plus any OpenAI-compatible model server. You can also point an agent at a model on your own computer.",
  },
  {
    question: "Is Whilo just a wrapper around ChatGPT?",
    answer:
      "No. Whilo is the workspace around the agents: persistent workspaces, routines that fire on a schedule, shared channels, approval gates and an audit log. The model is one part — ChatGPT, Claude, Gemini, Grok and others all run inside it.",
  },
  {
    question: "What can a Whilo Pet do that a ChatGPT agent cannot?",
    answer:
      "A Pet wakes up without a prompt: it checks your brand data, drafts the week's posts, publishes to connected accounts, drafts replies for your approval and compiles the report. ChatGPT agent mode works inside a session you open; a Pet works while you sleep.",
  },
  {
    question: "Which is cheaper?",
    answer:
      "ChatGPT Plus is about $20/mo per seat for a chat product. Whilo starts at $10/mo and Pro+ is $39/mo for a marketing employee that ships output, not a smarter chat window. They solve different jobs — many teams use both.",
  },
];

export const VS_OPENCLAW_FAQ: readonly LandingQuestion[] = [
  {
    question: "Is OpenClaw really free?",
    answer:
      "The software is $0 and open source — you pay only your model and API costs. The real cost is operations: an always-on machine, updates, channel credentials and your own guardrails. Whilo is free for personal use too, and adds hosted computers when you do not want to run a server.",
  },
  {
    question: "Does Whilo keep my data local like OpenClaw?",
    answer:
      "Yes — Whilo is local-first: workspaces, conversations and files live in a SQLite database on the computer that runs it. Agents still send requests to whichever AI provider you sign in to, same as any tool. Private network mode keeps device traffic on Tailscale or your own Wi-Fi.",
  },
  {
    question: "Can Whilo run the same models as OpenClaw?",
    answer:
      "Whilo Dots is model-agnostic in the same spirit: Codex with your ChatGPT plan, Claude Code with your Claude plan, Gemini, Grok, Cursor, OpenCode's free models, or any OpenAI-compatible server — your models, your keys.",
  },
  {
    question: "When is OpenClaw the better choice?",
    answer:
      "For hobby projects, privacy-maximalists with ops skills, and anyone who enjoys running their own agent infrastructure on zero budget. Whilo is for people who want the outcome — a team that does marketing — without the server admin work.",
  },
];

export const VS_VA_FAQ: readonly LandingQuestion[] = [
  {
    question: "Can an AI replace my virtual assistant?",
    answer:
      "For the recurring execution layer, mostly yes — content drafts, scheduling, comment replies, reports. For judgment, relationships and ambiguous work, no. Most teams end up hybrid: the Pet runs the recurring 80%, the human handles the 20% that needs a person.",
  },
  {
    question: "What about data privacy with an AI employee?",
    answer:
      "Whilo is local-first: chats, files and workspaces stay on your machines in a local database, and you choose which AI providers the agents use. Public actions wait for your approval by default, and every action lands in an audit log. A VA still needs an NDA and access management — the Pet needs neither because it never holds your keys.",
  },
  {
    question: "What if the Pet posts something wrong?",
    answer:
      "Approval gates are on by default for anything public: posts, DMs and replies wait for you. The Pet shows the estimated cost before each action and keeps brand memory — voice, data, past campaigns — so output drifts less over time, not more.",
  },
  {
    question: "How much does a VA really cost?",
    answer:
      "Part-time VAs commonly run $400–$800/mo (offshore rates around $5–15/hr), plus your briefing, QA and follow-up time — and turnover. A Whilo Pro+ plan is $39/mo for the recurring marketing loop. Prices vary; get quotes before you compare.",
  },
];

export const WHILO_VS_FAQS: Readonly<Record<string, readonly LandingQuestion[]>> = {
  "whilo-vs-lindy": VS_LINDY_FAQ,
  "whilo-vs-artisan": VS_ARTISAN_FAQ,
  "whilo-vs-relevance-ai": VS_RELEVANCE_FAQ,
  "whilo-vs-gumloop": VS_GUMLOOP_FAQ,
  "whilo-vs-n8n": VS_N8N_FAQ,
  "whilo-vs-chatgpt-agents": VS_CHATGPT_AGENTS_FAQ,
  "whilo-vs-openclaw": VS_OPENCLAW_FAQ,
  "whilo-vs-hiring-a-virtual-assistant": VS_VA_FAQ,
};
