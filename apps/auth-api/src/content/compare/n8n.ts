import { OPENBOT_LINKS } from "../../lib/landing-links";
import { type Comparison, OPENBOT_TEXT } from "./comparison";

// Every statement about n8n here is taken from n8n.io and its pricing and docs
// pages, each page used is in `sources`. Prices were read on 2026-11-30 and change
// often: check them again, and move `checkedAt`, whenever this file changes.

export const N8N_COMPARISON: Comparison = {
  rival: { name: "n8n", mark: "n8n" },
  answer:
    "Choose Whilo if you want AI employees that do marketing work — or a workspace where a team of agents already runs with computers, memory and approvals. Choose n8n if you want to build and own deterministic automations yourself, self-hosted or in its cloud, with more than 2,000 listed integrations.",
  chooseOpenBot: [
    "You want marketing employees that create, publish, reply and run tests out of the box, not workflows you design.",
    "You want agents that persist — with memory, routines and approvals — instead of stateless runs you assemble per execution.",
    "You want agents with their own computers and the AI plans you already pay for.",
    "You want your chats, files and company data to stay on your own computer.",
    "You do not want to maintain a build backlog of workflows.",
  ],
  rivalPlans:
    "n8n bills per workflow execution: the self-hosted Community edition is free under its Sustainable Use License, Cloud Starter is €20 a month billed annually (€24 monthly) for 2,500 executions, Pro €50 a month annually (€60 monthly) for 10,000, Business €667 a month annually and self-hosted only, and Enterprise is custom.",
  chooseRival: [
    "You enjoy building automation and want full control: n8n gives you more than 2,000 listed integrations and a visual canvas you own.",
    "You need deterministic plumbing — moving data between systems on a schedule — that you want to run yourself, free, forever.",
    "You want to self-host the automation platform on your own infrastructure.",
    "Your team already knows n8n and has workflows that work.",
  ],
  rows: [
    {
      icon: "tag",
      topic: "Price and account",
      openbot: OPENBOT_TEXT.price,
      rival:
        "Self-hosted Community is free. Cloud plans are billed annually: Starter €20 a month for 2,500 executions, Pro €50 a month for 10,000, Business €667 a month and self-hosted only, Enterprise custom. Every workflow run — and every chatbot message — counts as an execution.",
    },
    {
      icon: "cpu",
      topic: "Models and plans",
      openbot: OPENBOT_TEXT.models,
      rival:
        "n8n's AI nodes connect to model providers you configure — your own API keys, or n8n's hosted options. You pay the provider directly or through n8n's usage billing.",
      better: "rival",
    },
    {
      icon: "heart",
      topic: "What it does out of the box",
      openbot: OPENBOT_TEXT.pets,
      rival:
        "Nothing ready-made: n8n is a workflow platform. You build every automation — including any agent behavior — from nodes yourself.",
      better: "openbot",
    },
    {
      icon: "laptop",
      topic: "Where agents work",
      openbot: "On the computer that runs Whilo, or on a hosted Whilo server in the EU.",
      rival: "On your own server (self-hosted) or on n8n Cloud.",
      better: "rival",
    },
    {
      icon: "cloud",
      topic: "When your computer is off",
      openbot: OPENBOT_TEXT.offline,
      rival: "n8n Cloud keeps workflows running; self-hosted n8n runs wherever you deploy it.",
    },
    {
      icon: "phone",
      topic: "Remote access",
      openbot: OPENBOT_TEXT.remote,
      rival: "A web editor for building; executions run headless. Your data sits wherever you host it.",
    },
    {
      icon: "users",
      topic: "Teams",
      openbot: OPENBOT_TEXT.teams,
      rival: "Shared projects and credentials on team plans; workflows are shared assets your team maintains.",
    },
    {
      icon: "check",
      topic: "Who approves an action",
      openbot:
        "You do, by default. An agent shows a draft and waits for your approval before it sends a message for you, unless you or a routine that you set up tells it to send. Whilo Pets wait for approval on public actions such as posts, DMs and replies.",
      rival:
        "Whatever you build: n8n executes what the workflow says, with no product-level approval concept for public actions.",
      better: "openbot",
    },
    {
      icon: "puzzle",
      topic: "Integrations",
      openbot: "Agents use MCP servers, plugins from the Whilo catalog, and the tools on the computer that runs them.",
      rival:
        "More than 2,000 listed integrations, 400+ core nodes, plus community nodes and MCP support — the broadest plumbing catalog.",
      better: "rival",
    },
    {
      icon: "lock",
      topic: "Your data",
      openbot:
        "Workspaces, chats and files stay in a database on your computer. The provider you choose gets the requests you send. Product analytics, with no chat content, are on by default and linked to your account when you sign in; you can turn them off.",
      rival: "On self-hosted n8n, everything stays on your infrastructure. On n8n Cloud, it sits in n8n's cloud.",
      better: "rival",
    },
    {
      icon: "globe",
      topic: "Where you can use it",
      openbot: OPENBOT_TEXT.regions,
      rival: "Worldwide; self-hosted n8n has no region lock at all.",
    },
    {
      icon: "devices",
      topic: "Apps",
      openbot: OPENBOT_TEXT.apps,
      rival: "A web editor and API; no desktop or mobile apps to direct agents from.",
      better: "openbot",
    },
    {
      icon: "code",
      topic: "Source code",
      openbot: "On GitHub, under the PolyForm Noncommercial License 1.0.0.",
      rival:
        "n8n is source-available under the Sustainable Use License — free to self-host within its terms, not fully open source.",
    },
  ],
  intro:
    "n8n is the automation platform technical teams love: more than 2,000 listed integrations, a huge community, a free self-hosted edition, and an AI Agent node that can call models inside a workflow. It gives you the blocks, and you build everything. Whilo ships the team instead: Whilo Pets are ready-made marketing employees that create, publish, reply and run tests with zero setup, and Whilo Dots is a workspace where agents run persistently on their own computers with memory, routines and approval gates. The two can also coexist — keep n8n for deterministic plumbing, and let Whilo do the judgment work.",
  sections: [
    {
      title: "A canvas you build, or employees that work",
      openbot: OPENBOT_TEXT.pets,
      rival:
        "n8n gives you nodes and a canvas: every automation, including AI agent behavior, is a workflow you design and maintain. Its AI Agent node can reason and call tools, but the agent is stateless per execution unless you wire memory nodes yourself. Nothing in n8n is a marketing employee out of the box.",
      better: "openbot",
    },
    {
      title: "Models and what you pay",
      openbot: OPENBOT_TEXT.plansSection,
      rival:
        "n8n bills per execution on annual billing: a Cloud Starter plan is €20 a month for 2,500 executions, Pro €50 for 10,000, and Business €667 self-hosted only; monthly billing costs more, and the self-hosted Community edition is free. Model costs go to whichever provider you configure. Because each chatbot message or agent step counts as executions, conversational agents burn quota quickly — a real workflow plus an AI agent costs more than its sticker price suggests.",
      better: "rival",
    },
    {
      title: "Where the work happens",
      openbot: OPENBOT_TEXT.workSection,
      rival:
        "n8n runs wherever you deploy it: self-hosted on your own infrastructure, or on n8n Cloud. Executions are headless — there is no persistent agent 'machine' with a desktop, browser and files unless you build one.",
      better: "rival",
    },
    {
      title: "Agents versus workflows",
      openbot: OPENBOT_TEXT.teamSection,
      rival:
        "In n8n, an 'agent' is a node inside a workflow: it runs when the workflow triggers and forgets unless you add memory nodes. In Whilo, agents are persistent employees — each with a job, a workspace, memory across restarts, routines on a schedule, and the ability to hand work to each other.",
      better: "openbot",
    },
    {
      title: "They can coexist",
      openbot:
        "Whilo agents can call the tools on the computer that runs them, and connect to MCP servers — so a Whilo agent can trigger or consume n8n webhooks for the plumbing it needs. The honest split: keep n8n for deterministic plumbing you want to own, and let Whilo Pets and Dots do the judgment work — content, replies, tests — where a workflow canvas becomes a maintenance liability.",
      rival:
        "n8n's own answer to agents is the AI Agent node plus memory nodes, all inside your workflow. It is the right tool when you want to own every step; it is the wrong tool when you want a marketing employee, not a build project.",
    },
    {
      title: "Data and privacy",
      openbot:
        "Whilo keeps workspaces, conversations, attachments and browser data in a SQLite database on the computer that runs it. Whilo keeps no other copy. On a hosted Whilo server, the database is on that server in the EU. An account holds your profile, team memberships, invitations, sign-in sessions, the settings that let devices find each other, and any agent templates that you publish. Product analytics, which never include chat content, are on by default and linked to your account when you sign in; you can turn them off in Settings.",
      rival:
        "Self-hosted n8n keeps everything on your infrastructure — the strongest data story in this comparison. n8n Cloud stores execution data in n8n's cloud.",
      better: "rival",
    },
  ],
  faq: [
    {
      question: "Is Whilo an alternative to n8n?",
      answer:
        "Different layers. n8n is a workflow automation platform: you build every automation yourself. Whilo is AI employees and an agent workspace: Whilo Pets do marketing out of the box, and Whilo Dots runs a persistent team of agents. Many teams keep n8n for plumbing and use Whilo for the work that needs judgment.",
    },
    {
      question: "Is n8n cheaper than Whilo?",
      answer:
        "Self-hosted n8n is free, and Cloud starts at €20 a month — but you pay in build and maintenance time, and executions bill per run. Whilo is free for noncommercial use, and paid plans and credit packs start at $10; its agents use the AI plans you already pay for.",
    },
    {
      question: "Does n8n have AI agents?",
      answer:
        "n8n has an AI Agent node that can call models and tools inside a workflow, plus memory nodes for persistence you wire yourself. Whilo's agents are persistent employees with their own workspaces, routines, memory and approval gates — not nodes in a canvas.",
    },
    {
      question: "Can Whilo and n8n work together?",
      answer:
        "Yes. Whilo agents can reach tools through MCP servers and call endpoints on the computer that runs them, so they can consume or trigger n8n webhooks. A common split: n8n moves data deterministically; Whilo does content, replies and tests.",
    },
    {
      question: "Is n8n open source?",
      answer:
        "n8n is source-available under the Sustainable Use License: free to self-host within its terms, with paid plans for teams and features. Whilo's desktop app is on GitHub under the PolyForm Noncommercial License 1.0.0, also free for noncommercial use.",
    },
    {
      question: "Which is better for a non-technical founder?",
      answer:
        "Whilo, clearly: Whilo Pets start doing marketing work from a description of your business, while n8n requires building and maintaining workflows. n8n is the better choice for a technical team that wants to own its automation stack.",
    },
    {
      question: "Does n8n publish to social media for me?",
      answer:
        "You can build social posting workflows in n8n from its nodes. Whilo Pets publish to the social networks you connect, reply to comments, and wait for your approval before public actions by default.",
    },
  ],
  sources: [
    { label: "n8n", url: "https://n8n.io/" },
    { label: "n8n pricing", url: "https://n8n.io/pricing" },
    { label: "n8n docs", url: "https://docs.n8n.io/" },
    { label: "Whilo privacy notes", url: OPENBOT_LINKS.privacy },
    { label: "Whilo source code", url: OPENBOT_LINKS.repository },
  ],
  checkedAt: "2026-11-30",
};
