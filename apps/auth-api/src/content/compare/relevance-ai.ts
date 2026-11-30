import { OPENBOT_LINKS } from "../../lib/landing-links";
import { type Comparison, OPENBOT_TEXT } from "./comparison";

// Every statement about Relevance AI here is taken from relevanceai.com and its
// pricing page, each page used is in `sources`. Prices were read on 2026-11-30 and
// change often: check them again, and move `checkedAt`, whenever this file changes.

export const RELEVANCE_AI_COMPARISON: Comparison = {
  rival: { name: "Relevance AI", mark: "relevance-ai" },
  answer:
    "Choose Whilo if you want a ready-made team of agents that does marketing work — or a workspace where agents already have computers and playbooks. Choose Relevance AI if you have engineers who want to build and compose a custom agent workforce, action by action, with radical cost transparency.",
  chooseOpenBot: [
    "You want marketing employees that create, publish, reply and run tests out of the box, not a platform to assemble agents on.",
    "You want agents with their own computers and the AI plans you already pay for.",
    "You want your chats, files and company data to stay on your own computer.",
    "You want a free app with source code you can read, on macOS, Windows and Linux.",
    "You do not want to design actions, wire vendors and debug orchestration as a build project.",
  ],
  rivalPlans:
    "Relevance AI bills in actions plus vendor credits: the Pro plan is $19 a month billed annually ($29 monthly) for 2,500 actions and $20 in vendor credits, the Team plan $234 a month annually ($349 monthly) for 7,000 actions and $70 in credits, and Enterprise is custom. Top-ups cost $80 per 1,000 actions. The free plan is retired for new signups.",
  chooseRival: [
    "You have engineers who want full composability: design your own actions, wire your own vendors, and debug orchestration yourself.",
    "You want the most transparent pricing in the category: actions are separated from vendor credits, and you can bring your own keys.",
    "You need more than 2,000 native integrations.",
    "Your agents must run as part of your own software, not as employees you direct.",
  ],
  rows: [
    {
      icon: "tag",
      topic: "Price and account",
      openbot: OPENBOT_TEXT.price,
      rival:
        "Pro is $19 a month billed annually ($29 monthly) for 2,500 actions and $20 in vendor credits; Team is $234 a month annually ($349 monthly) for 7,000 actions and $70 in credits, with rollover. Top-ups cost $80 per 1,000 actions. The free plan is retired for new signups.",
    },
    {
      icon: "cpu",
      topic: "Models and plans",
      openbot: OPENBOT_TEXT.models,
      rival:
        "Relevance AI separates vendor credits from its own actions: model costs pass through without markup, and you can bring your own keys. Compute and orchestration fees apply on top.",
      better: "rival",
    },
    {
      icon: "heart",
      topic: "What it does out of the box",
      openbot: OPENBOT_TEXT.pets,
      rival:
        "Nothing ready-made for marketing: Relevance AI is a workforce builder. You design actions, wire vendors and assemble the agents yourself.",
      better: "openbot",
    },
    {
      icon: "laptop",
      topic: "Where agents work",
      openbot: "On the computer that runs Whilo, or on a hosted Whilo server in the EU.",
      rival: "On Relevance AI's vendor-managed runtime in its cloud.",
      better: "openbot",
    },
    {
      icon: "cloud",
      topic: "When your computer is off",
      openbot: OPENBOT_TEXT.offline,
      rival: "Relevance AI runs in its cloud, so it keeps working while your computer is off.",
    },
    {
      icon: "phone",
      topic: "Remote access",
      openbot: OPENBOT_TEXT.remote,
      rival: "A web app and API. Your data sits in Relevance AI's cloud.",
    },
    {
      icon: "users",
      topic: "Teams",
      openbot: OPENBOT_TEXT.teams,
      rival: "Shared workspaces where your team builds and manages agents together, with roles and permissions.",
    },
    {
      icon: "check",
      topic: "Who approves an action",
      openbot:
        "You do, by default. An agent shows a draft and waits for your approval before it sends a message for you, unless you or a routine that you set up tells it to send. Whilo Pets wait for approval on public actions such as posts, DMs and replies.",
      rival: "Approval behavior is whatever you build into your actions and workflows.",
      better: "openbot",
    },
    {
      icon: "puzzle",
      topic: "Integrations",
      openbot: "Agents use MCP servers, plugins from the Whilo catalog, and the tools on the computer that runs them.",
      rival: "More than 2,000 native integrations, the deepest catalog in this category.",
      better: "rival",
    },
    {
      icon: "lock",
      topic: "Your data",
      openbot:
        "Workspaces, chats and files stay in a database on your computer. The provider you choose gets the requests you send. Product analytics, with no chat content, are on by default and linked to your account when you sign in; you can turn them off.",
      rival: "Stored in Relevance AI's cloud, with SOC 2 and other enterprise controls on higher plans.",
      better: "openbot",
    },
    {
      icon: "globe",
      topic: "Where you can use it",
      openbot: OPENBOT_TEXT.regions,
      rival: "Worldwide, in English.",
      better: "openbot",
    },
    {
      icon: "devices",
      topic: "Apps",
      openbot: OPENBOT_TEXT.apps,
      rival: "A web app and an API for embedding agents in your own product.",
    },
    {
      icon: "code",
      topic: "Source code",
      openbot: "On GitHub, under the PolyForm Noncommercial License 1.0.0.",
      rival: "A closed service that runs only on Relevance AI's servers.",
      better: "openbot",
    },
  ],
  intro:
    "Relevance AI gives you the parts of an agent workforce: actions you design, vendors you wire, more than 2,000 integrations, and pricing that separates model credits from its own actions. It is a composable platform for technical teams, and its cost transparency is the best in the category. Whilo ships the finished team: Whilo Pets are ready-made marketing employees that create, publish, reply and run tests, and Whilo Dots is a workspace where agents run on their own computers with the AI plans you already pay for. The difference is assembly time: Relevance gives you a kit, and Whilo gives you employees.",
  sections: [
    {
      title: "A kit of parts, or a team that ships",
      openbot: OPENBOT_TEXT.pets,
      rival:
        "Relevance AI is a workforce builder, not an employee. You define actions, connect vendors and models, and compose agents yourself. That flexibility is real — and it is a build project: every agent you want is designed, wired and debugged by your team before it produces anything.",
      better: "openbot",
    },
    {
      title: "Models and what you pay",
      openbot: OPENBOT_TEXT.plansSection,
      rival:
        "Relevance AI separates its own actions from vendor credits: model costs pass through without markup, and you can bring your own keys. Pro is $19 a month billed annually ($29 monthly) for 2,500 actions and $20 in vendor credits; Team is $234 a month annually ($349 monthly) for 7,000 actions and $70 in credits; top-ups are $80 per 1,000 actions. Compute and orchestration fees apply on top of the model costs, so the real bill per agent depends on how much work it does.",
      better: "rival",
    },
    {
      title: "Where the work happens",
      openbot: OPENBOT_TEXT.workSection,
      rival:
        "Relevance AI runs on its vendor-managed cloud runtime. Your agents and their state live in Relevance AI's service, not on computers you control.",
      better: "openbot",
    },
    {
      title: "How agents work as a team",
      openbot: OPENBOT_TEXT.teamSection,
      rival:
        "In Relevance AI you build the team: agents you compose, with whatever hand-offs and shared state you design into your actions and workflows.",
      better: "openbot",
    },
    {
      title: "Data and privacy",
      openbot:
        "Whilo keeps workspaces, conversations, attachments and browser data in a SQLite database on the computer that runs it. Whilo keeps no other copy. On a hosted Whilo server, the database is on that server in the EU. An account holds your profile, team memberships, invitations, sign-in sessions, the settings that let devices find each other, and any agent templates that you publish. Product analytics, which never include chat content, are on by default and linked to your account when you sign in; you can turn them off in Settings.",
      rival:
        "Relevance AI stores your data in its cloud and offers enterprise controls such as SOC 2 on higher plans. If your agents must run inside your own software, Relevance AI's API and embedding options are built for that.",
    },
  ],
  faq: [
    {
      question: "Is Whilo an alternative to Relevance AI?",
      answer:
        "Yes, if what you need is the outcome rather than the platform. Relevance AI is a composable agent workforce builder: you design actions, wire vendors and assemble agents. Whilo ships ready-made marketing employees (Pets) and a workspace where agents run on their own computers (Dots).",
    },
    {
      question: "Is Relevance AI cheaper than Whilo?",
      answer:
        "It depends on the work. Relevance AI's Pro plan starts at $19 a month billed annually ($29 monthly) plus vendor credits and compute fees, and scales by actions; the free plan is retired. Whilo is free for noncommercial use, and paid plans and credit packs start at $10 — its agents use the AI plans you already pay for.",
    },
    {
      question: "Can I bring my own model keys to Whilo?",
      answer:
        "Yes — Whilo Dots runs agents on the providers you already pay for, including your ChatGPT, Claude, Gemini, Cursor, Cline and Muse Code accounts, and OpenAI-compatible servers of your own. Relevance AI also supports bring-your-own-keys for its vendors.",
    },
    {
      question: "Does Relevance AI have ready-made marketing agents?",
      answer:
        "No — Relevance AI gives you the parts and you assemble the agents. Whilo Pets are ready-made marketing employees that create, publish to the social networks you connect, reply to comments and run tests.",
    },
    {
      question: "Which has more integrations?",
      answer:
        "Relevance AI advertises more than 2,000 native integrations. Whilo agents use MCP servers, the Whilo plugin catalog, and the tools on the computer that runs them — a smaller but curated set that covers marketing and everyday work.",
    },
    {
      question: "Is Relevance AI open source?",
      answer:
        "No. Relevance AI is a closed cloud platform. Whilo's desktop app is on GitHub under the PolyForm Noncommercial License 1.0.0, free for noncommercial use.",
    },
    {
      question: "Can I embed agents in my own product?",
      answer:
        "Relevance AI is built for that: it offers an API for embedding agents in your software. Whilo is a workspace and app for teams to run agents, not an agent API for your product.",
    },
  ],
  sources: [
    { label: "Relevance AI", url: "https://relevanceai.com/" },
    { label: "Relevance AI pricing", url: "https://relevanceai.com/pricing" },
    { label: "Relevance AI docs", url: "https://relevanceai.com/docs" },
    { label: "Whilo privacy notes", url: OPENBOT_LINKS.privacy },
    { label: "Whilo source code", url: OPENBOT_LINKS.repository },
  ],
  checkedAt: "2026-11-30",
};
