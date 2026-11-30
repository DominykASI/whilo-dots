// The one list of published comparisons. Like news and guides, the sitemap, the
// feed, the head tags and the build-time image generator read it. The page itself
// is not prose: it is drawn from the data in src/content/compare.
//
// No JSX here, for the same reason `content-collection.ts` holds none.

import { type ContentCollection, publishedFirst } from "./content-collection";
import { NEWS_AUTHOR } from "./news";

export const COMPARE_COLLECTION: ContentCollection<"compare"> = {
  id: "compare",
  indexRoute: "/compare",
  articleRoute: "/compare/$slug",
  name: "Compare",
  indexTitle: "Compare Whilo with other AI agent apps",
  indexDescription:
    "How AI agent apps compare: Whilo against other apps, coding agents against each other, and where agents run, which models they use and what they cost.",
  indexSocialImage: {
    path: "/social/compare.jpg",
    alt: "Better together. Whilo agents around a glass arch",
  },
  feedTitle: "Whilo comparisons",
  backLabel: "All comparisons",
  moreTitle: "More comparisons",
  imageEyebrow: "WHILO · COMPARE",
  articles: publishedFirst([
    {
      // A prose page, not a data comparison: its body lives in src/content/seo and
      // routes/compare/$slug.tsx draws it with the article page when COMPARISONS
      // has no entry for the slug.
      slug: "whilo-vs-lindy",
      title: "Whilo vs Lindy: A Generalist Assistant or a Marketing Employee",
      description:
        "Lindy charges $29.99 per seat for a generalist AI assistant. Whilo Pets is a marketing employee that creates, publishes and replies — from $10/mo, no per-seat pricing.",
      publishedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "whilo-vs-artisan",
      title: "Whilo vs Artisan: $39/mo Marketing Team vs $1,500+/mo AI SDR",
      description:
        "Artisan's Ava is an AI BDR starting around $1,500/mo on annual contracts. Whilo gives founders a full marketing employee — content, social, email — from $39/mo.",
      publishedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "whilo-vs-relevance-ai",
      title: "Whilo vs Relevance AI: Hire Agents or Build Them",
      description:
        "Relevance AI is a DIY agent workforce platform ($19–$234/mo, actions plus credits). Whilo Dots ships the workspace with agents, computers and marketing playbooks ready.",
      publishedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "whilo-vs-gumloop",
      title: "Whilo vs Gumloop: Agent Builder vs Agent Employees",
      description:
        "Gumloop builds agents in visual flows ($37–$244/mo, compute billed per minute). Whilo Dots gives you agents with their own computers, and Pets that already do marketing.",
      publishedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "whilo-vs-n8n",
      title: "Whilo vs n8n: AI Agents Without Building 500 Workflows",
      description:
        "n8n gives you 500+ integrations and an AI Agent node — you build everything. Whilo Dots ships the agent team and computers; Whilo Pets do marketing with zero setup.",
      publishedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "whilo-vs-chatgpt-agents",
      title: "Whilo vs ChatGPT Agents: A Chat That Waits vs an Employee That Works",
      description:
        "ChatGPT agents can browse and use apps when you ask. Whilo Pets wake up, check your data, publish, reply and report — every day, without a prompt.",
      publishedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "whilo-vs-openclaw",
      title: "Whilo vs OpenClaw: Self-Hosted Assistant vs Managed Agent Team",
      description:
        "OpenClaw is a free open-source personal assistant that runs on your machine. Whilo Dots is the managed version: hosted computers, persistent team memory, approvals — your models, your keys.",
      publishedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "whilo-vs-hiring-a-virtual-assistant",
      title: "Whilo vs Hiring a VA: $39/mo AI Marketer vs $600+/mo Human Assistant",
      description:
        "A part-time VA costs $400–$800/mo plus management time. Whilo Pets do the recurring marketing work 24/7 for $39/mo — with approvals you control.",
      publishedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "lindy",
      title: "Whilo vs Lindy: A Generalist Assistant or a Marketing Employee",
      description:
        "Whilo vs Lindy: a general AI assistant billed per seat, or ready-made marketing employees and an agent workspace that use the AI plans you already pay for.",
      publishedAt: "2026-11-30",
      updatedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "sintra",
      title: "Whilo vs Sintra: A Fixed Roster or Employees You Direct",
      description:
        "Whilo vs Sintra: twelve named AI helpers on a flat cloud subscription, or marketing employees and an agent workspace on your own computer with your own AI plans.",
      publishedAt: "2026-11-30",
      updatedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "marblism",
      title: "Whilo vs Marblism: A Fixed Roster or Employees You Direct",
      description:
        "Whilo vs Marblism: seven named AI employees on one flat subscription, or marketing employees and an agent workspace on your own computer with your own AI plans.",
      publishedAt: "2026-11-30",
      updatedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "relevance-ai",
      title: "Whilo vs Relevance AI: Hire Agents or Build Them",
      description:
        "Whilo vs Relevance AI: a composable agent workforce builder billed in actions and credits, or ready-made marketing employees and an agent workspace with computers included.",
      publishedAt: "2026-11-30",
      updatedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "n8n",
      title: "Whilo vs n8n: AI Agents Without Building 500 Workflows",
      description:
        "Whilo vs n8n: a workflow platform you build yourself, billed per execution, or ready-made marketing employees and a persistent agent team with approvals.",
      publishedAt: "2026-11-30",
      updatedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "gumloop",
      title: "Whilo vs Gumloop: Agent Builder vs Agent Employees",
      description:
        "Whilo vs Gumloop: agents designed as visual flows billed per compute minute, or marketing employees and a persistent agent workspace with computers included.",
      publishedAt: "2026-11-30",
      updatedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "paperclip",
      title: "Whilo vs Paperclip: An App, Not a Server to Set Up",
      description:
        "Whilo vs Paperclip: a desktop app with iPhone and Android apps and no VPN, or a Node.js server with an org chart and budgets. Setup, phones, price, license.",
      publishedAt: "2026-10-23",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "viktor",
      title: "Whilo vs Viktor: A Private, Local Alternative",
      description:
        "Whilo is a free, private Viktor alternative: run a team of AI agents on your own computer, with the AI plans you already pay for, no credits, and your data kept there.",
      publishedAt: "2026-10-23",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "instinct",
      title: "Whilo vs Instinct: A Private, Local Alternative",
      description:
        "Whilo is a free, private Instinct alternative: run a team of AI agents on your own computer, keep your data there, and approve each message before it is sent.",
      publishedAt: "2026-10-15",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "best-ai-agent-apps",
      title: "Best AI Agent Apps in 2026: 19 Apps Compared",
      description:
        "19 AI agent apps compared: Whilo, Claude Code, Codex, Cursor, Antigravity, Devin, Manus, Lindy, Sintra and more. Where they run, models, price and benchmark scores.",
      publishedAt: "2026-10-03",
      updatedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "codex-vs-claude-code",
      title: "Codex vs Claude Code: Which Coding Agent to Use",
      description:
        "Codex vs Claude Code: benchmark scores, cost per task, plans, sandboxes and privacy, from official sources. Or run both as one team in Whilo.",
      publishedAt: "2026-10-03",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "claude-code-vs-antigravity",
      title: "Claude Code vs Antigravity: Claude or Gemini Agent",
      description:
        "Claude Code vs Google Antigravity: benchmark scores, cost per task, plans, apps and privacy, from official sources. Or run both in Whilo.",
      publishedAt: "2026-10-03",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "cursor-vs-claude-code",
      title: "Cursor vs Claude Code: Editor or Terminal Agent",
      description:
        "Cursor vs Claude Code: an editor with many models, or Claude's agent in your terminal. Plans, cloud agents and privacy, from official sources.",
      publishedAt: "2026-10-03",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "chatgpt-dots",
      title: "Whilo vs ChatGPT dots: A Local Alternative",
      description:
        "Whilo is a free, local ChatGPT dots alternative: run a team of AI agents on your own computer, in any country, with the ChatGPT plan you already pay for.",
      publishedAt: "2026-10-02",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "devin",
      title: "Whilo vs Devin: A Local Devin Alternative",
      description:
        "Whilo is a free, local Devin alternative: run Codex, Claude Code, Gemini and Grok as a coding agent team on your computer, with plans you already have.",
      publishedAt: "2026-09-27",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "claude-cowork",
      title: "Whilo vs Claude Cowork: A Local Alternative",
      description:
        "Whilo vs Claude Cowork: run Claude Code, Codex, Gemini and Grok as a team on your own computer, with the AI plans you already pay for. Compare the two.",
      publishedAt: "2026-09-27",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "manus",
      title: "Whilo vs Manus: A Local Manus Alternative",
      description:
        "Whilo is a free, local Manus alternative: run a team of AI agents on your own computer with the ChatGPT, Claude, Gemini or Grok plan you already pay for.",
      publishedAt: "2026-09-27",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "openclaw",
      title: "Whilo vs OpenClaw: An OpenClaw Alternative",
      description:
        "Whilo vs OpenClaw (formerly Clawdbot and Moltbot): run Codex, Claude Code, Gemini and Grok as a team on your computer, and reach them from your phone.",
      publishedAt: "2026-09-27",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "hermes-agent",
      title: "Whilo vs Hermes Agent: A Hermes Agent Alternative",
      description:
        "Whilo vs Hermes Agent: run Codex, Claude Code, Gemini and Grok as a team on your computer, with the AI plans you already pay for. Compare the two.",
      publishedAt: "2026-09-27",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "muse",
      title: "Whilo vs Muse: A Local Alternative to Meta's Muse",
      description:
        "Whilo is a free, local alternative to Meta's Muse: run Muse Code, Codex, Claude Code and Gemini as a team on your computer, with the plans you have.",
      publishedAt: "2026-09-27",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      // Published first in /news, as whilo-vs-grokbot. That URL answers with a
      // permanent redirect here (routes/news/whilo-vs-grokbot.ts).
      slug: "grok-bot",
      title: "Whilo vs Grok Bot: A Local Grok Bot Alternative",
      description:
        "Whilo is a free, local Grok Bot alternative: run AI agents on your computer with the ChatGPT, Claude, Gemini or Grok plan you already pay for.",
      publishedAt: "2026-09-24",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
  ]),
};
