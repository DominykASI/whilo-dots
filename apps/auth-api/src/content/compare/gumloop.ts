import { OPENBOT_LINKS } from "../../lib/landing-links";
import { type Comparison, OPENBOT_TEXT } from "./comparison";

// Every statement about Gumloop here is taken from gumloop.com and its pricing
// page, each page used is in `sources`. Prices were read on 2026-11-30 and change
// often: check them again, and move `checkedAt`, whenever this file changes.

export const GUMLOOP_COMPARISON: Comparison = {
  rival: { name: "Gumloop", mark: "gumloop" },
  answer:
    "Choose Whilo if you want AI employees that do marketing work — or a workspace where a team of agents already runs with their own computers, memory and approvals. Choose Gumloop if you want to design agents as visual flows yourself, with auditable steps and tokens and compute billed at cost.",
  chooseOpenBot: [
    "You want marketing employees that create, publish, reply and run tests out of the box, not flows you design.",
    "You want agents that persist — with memory, routines and approval gates — instead of runs inside flows.",
    "You want agents with dedicated computers included in your plan, not sessions billed by the minute.",
    "You want agents to use the AI plans you already pay for.",
    "You want your chats, files and company data to stay on your own computer.",
  ],
  rivalPlans:
    "Gumloop bills in credits on one Pro plan: $37 a month for 20,000 credits (7,400 at list price plus 12,600 bonus) with unlimited seats, and Enterprise custom. There is no free plan — new accounts get a 14-day free trial of Pro. One credit is $0.005; models are billed at cost, orchestration adds an 8% fee, and compute costs 5 credits a minute.",
  chooseRival: [
    "You want to design agents as visual flows and audit every step yourself.",
    "You want honest pass-through pricing: tokens and compute billed at cost, with no markup on the model.",
    "You want agents that write reusable skills for your team, with a shared Company Brain.",
    "Your team thinks in workflows and has the time to build them.",
  ],
  rows: [
    {
      icon: "tag",
      topic: "Price and account",
      openbot: OPENBOT_TEXT.price,
      rival:
        "Pro is $37 a month for 20,000 credits with unlimited seats; Enterprise is custom. There is no free plan — new accounts get a 14-day free trial. Credits are $0.005 each, models pass through at cost, orchestration adds 8%, and compute costs 5 credits a minute.",
    },
    {
      icon: "cpu",
      topic: "Models and plans",
      openbot: OPENBOT_TEXT.models,
      rival:
        "Gumloop bills model tokens at cost with an 8% orchestration fee on top. You cannot plug in a ChatGPT, Claude or other consumer plan; you pay through Gumloop's credits. Bring-your-own API keys are supported on paid plans.",
      better: "openbot",
    },
    {
      icon: "heart",
      topic: "What it does out of the box",
      openbot: OPENBOT_TEXT.pets,
      rival:
        "Nothing ready-made: Gumloop is a flow builder. You assemble agents from nodes — including its own nodes that let agents write reusable skills — and share memory through Company Brain.",
      better: "openbot",
    },
    {
      icon: "laptop",
      topic: "Where agents work",
      openbot: "On the computer that runs Whilo, or on a hosted Whilo server in the EU.",
      rival: "On Gumloop's cloud runtime. Browser and computer sessions run in its hosted environment.",
      better: "openbot",
    },
    {
      icon: "cloud",
      topic: "When your computer is off",
      openbot: OPENBOT_TEXT.offline,
      rival:
        "Gumloop runs in its cloud, so it keeps working while your computer is off — but every compute minute is billed.",
    },
    {
      icon: "phone",
      topic: "Remote access",
      openbot: OPENBOT_TEXT.remote,
      rival: "A web app. Your data sits in Gumloop's cloud.",
    },
    {
      icon: "users",
      topic: "Teams",
      openbot: OPENBOT_TEXT.teams,
      rival: "Shared workspaces on team plans, with Company Brain as shared memory across the team's agents.",
    },
    {
      icon: "check",
      topic: "Who approves an action",
      openbot:
        "You do, by default. An agent shows a draft and waits for your approval before it sends a message for you, unless you or a routine that you set up tells it to send. Whilo Pets wait for approval on public actions such as posts, DMs and replies.",
      rival:
        "Whatever you build into the flow: Gumloop executes the steps the flow defines, with human-in-the-loop nodes you add yourself.",
      better: "openbot",
    },
    {
      icon: "puzzle",
      topic: "Integrations",
      openbot: "Agents use MCP servers, plugins from the Whilo catalog, and the tools on the computer that runs them.",
      rival: "Integrations for popular apps as flow nodes, plus MCP support.",
      better: "rival",
    },
    {
      icon: "lock",
      topic: "Your data",
      openbot:
        "Workspaces, chats and files stay in a database on your computer. The provider you choose gets the requests you send. Product analytics, with no chat content, are on by default and linked to your account when you sign in; you can turn them off.",
      rival:
        "Stored in Gumloop's cloud. Its public pages do not detail where the data is stored or its certifications.",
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
      rival: "A web app for building and running flows.",
      better: "openbot",
    },
    {
      icon: "code",
      topic: "Source code",
      openbot: "On GitHub, under the PolyForm Noncommercial License 1.0.0.",
      rival: "A closed service that runs only on Gumloop's servers.",
      better: "openbot",
    },
  ],
  intro:
    "Gumloop builds agents the way engineers build software: visual flows of nodes, auditable step by step, with tokens and compute billed at cost and an 8% orchestration fee. Its pricing is honest, and its agents can write reusable skills for the team. But it is still a builder — the agent exists inside a flow and runs when the flow triggers. Whilo ships the workers instead: Whilo Pets are ready-made marketing employees that create, publish, reply and run tests, and Whilo Dots is a workspace where persistent agents run on their own computers with memory, routines and approvals, using the AI plans you already pay for.",
  sections: [
    {
      title: "A flow canvas, or employees that persist",
      openbot: OPENBOT_TEXT.pets,
      rival:
        "In Gumloop, an agent is a flow: nodes that call models, tools and each other, with every step visible and auditable. Gumloop's agents can also write reusable skills, and Company Brain gives the team shared memory. What the agent does is exactly what the flow says — and when the flow ends, the run ends. There is no employee with a job that keeps going between runs.",
      better: "openbot",
    },
    {
      title: "Models and what you pay",
      openbot: OPENBOT_TEXT.plansSection,
      rival:
        "Gumloop is honest about cost: model tokens pass through at cost, orchestration adds 8%, and credits are $0.005 each — Pro is $37 a month for 20,000 credits with unlimited seats. The catch is compute: browser and computer sessions bill 5 credits a minute, so long computer-use tasks get expensive fast, and you cannot use a consumer AI plan you already pay for.",
      better: "openbot",
    },
    {
      title: "Where the work happens",
      openbot: OPENBOT_TEXT.workSection,
      rival:
        "Gumloop runs in its cloud. Agents execute in Gumloop's hosted environment — there are no dedicated computers included in a plan, and compute time is metered.",
      better: "openbot",
    },
    {
      title: "How agents work as a team",
      openbot: OPENBOT_TEXT.teamSection,
      rival:
        "Gumloop's team story is shared flows and Company Brain: everyone builds on the same canvas and memory. Agents do not have individual persistent jobs — the flows are the team.",
      better: "openbot",
    },
    {
      title: "Auditability versus approval",
      openbot:
        "Whilo's audit story is the action log plus approval gates: you see what each agent did, and public actions wait for your approval by default. Gumloop's audit story is the visual flow itself — every step is inspectable, which is better for debugging a workflow and weaker for governing what an agent may do unsupervised.",
      rival:
        "Gumloop's flows are fully auditable: you can see and edit every step an agent takes. Whilo's agents act with more autonomy between approvals — you govern outcomes, not individual steps.",
    },
    {
      title: "Data and privacy",
      openbot:
        "Whilo keeps workspaces, conversations, attachments and browser data in a SQLite database on the computer that runs it. Whilo keeps no other copy. On a hosted Whilo server, the database is on that server in the EU. An account holds your profile, team memberships, invitations, sign-in sessions, the settings that let devices find each other, and any agent templates that you publish. Product analytics, which never include chat content, are on by default and linked to your account when you sign in; you can turn them off in Settings.",
      rival:
        "Gumloop stores your data in its cloud. Its public pages do not name where the data is stored, which certifications it holds, or whether it trains on your data — check its terms before you connect client work.",
    },
  ],
  faq: [
    {
      question: "Is Whilo an alternative to Gumloop?",
      answer:
        "Yes, if what you need is the outcome rather than the builder. Gumloop is a visual agent and flow builder: you design every agent as a canvas of nodes. Whilo ships ready-made marketing employees (Pets) and a workspace where persistent agents run on their own computers (Dots).",
    },
    {
      question: "Is Gumloop cheaper than Whilo?",
      answer:
        "Gumloop Pro costs $37 a month and includes unlimited seats, but compute bills per minute (5 credits) and orchestration adds 8%; there is no free plan, only a 14-day free trial. Whilo is free for noncommercial use, and paid plans and credit packs start at $10 — its agents use the AI plans you already pay for, with computers included.",
    },
    {
      question: "Does Gumloop have ready-made marketing agents?",
      answer:
        "No — Gumloop gives you the canvas and you build the agents. Whilo Pets are ready-made marketing employees that create, publish to the social networks you connect, reply to comments and run tests.",
    },
    {
      question: "Can I use my own AI subscription with Gumloop?",
      answer:
        "No — Gumloop bills model tokens through its credits at cost plus an 8% orchestration fee. Whilo runs agents on the plans you already pay for: ChatGPT, Claude, Gemini, Grok, Cursor, Cline and Muse Code accounts, plus OpenAI-compatible servers of your own.",
    },
    {
      question: "Which is better for computer-use tasks?",
      answer:
        "Gumloop bills computer and browser sessions per minute, which makes long tasks expensive. Whilo includes computers with its plans — dedicated machines agents work on — so long-running work does not meter by the minute.",
    },
    {
      question: "Is Gumloop open source?",
      answer:
        "No. Gumloop is a closed cloud service. Whilo's desktop app is on GitHub under the PolyForm Noncommercial License 1.0.0, free for noncommercial use.",
    },
    {
      question: "Can I audit what Gumloop agents do?",
      answer:
        "Yes — Gumloop's visual flows show every step an agent takes, which is excellent for debugging workflows. Whilo's agents act with more autonomy between approvals; you review the action log and approve public actions rather than inspecting each step.",
    },
  ],
  sources: [
    { label: "Gumloop", url: "https://www.gumloop.com/" },
    { label: "Gumloop pricing", url: "https://www.gumloop.com/pricing" },
    { label: "Gumloop docs", url: "https://docs.gumloop.com/" },
    { label: "Whilo privacy notes", url: OPENBOT_LINKS.privacy },
    { label: "Whilo source code", url: OPENBOT_LINKS.repository },
  ],
  checkedAt: "2026-11-30",
};
