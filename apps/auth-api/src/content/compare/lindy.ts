import { OPENBOT_LINKS } from "../../lib/landing-links";
import { type Comparison, OPENBOT_TEXT } from "./comparison";

// Every statement about Lindy here is taken from lindy.ai and its documentation,
// each page used is in `sources`. Prices were read on 2026-11-30 and change often:
// check them again, and move `checkedAt`, whenever this file changes.

export const LINDY_COMPARISON: Comparison = {
  rival: { name: "Lindy", mark: "lindy" },
  answer:
    "Choose Whilo if you want AI employees that do marketing work — create, publish, reply and test — or a team of agents on your own computer with the AI plans you already pay for. Choose Lindy if you want one general AI assistant in Slack and iMessage that helps the whole team with inbox, calendar and admin work.",
  chooseOpenBot: [
    "You want marketing done, not only an assistant that answers: content, publishing, replies and tests.",
    "You already pay for ChatGPT, Claude, Gemini, Grok, Cursor, Cline or Muse Code, and you do not want to pay per seat and per credit again.",
    "Your chats, files and company data must stay on your own computer, not on a service's servers.",
    "You want a team of agents, each with its own job, not one generalist for the whole company.",
    "You want a free app with source code you can read, on macOS, Windows and Linux.",
  ],
  rivalPlans:
    "Lindy is model-agnostic: you pick the model for each task from the ones it runs, but every task still spends credits, and you cannot plug in a ChatGPT or Claude plan that you already pay for. You pay per active user — free to start with $50 in credits for 7 days, then the Team plan at $29.99 a month per active user for 3,000 credits, with top-ups at $10 per 1,000 credits.",
  chooseRival: [
    "Your team lives in Slack or iMessage, and you want one AI teammate that everyone can mention there.",
    "Your bottleneck is inbox, calendar and general admin across the whole company, not marketing output.",
    "You want an assistant that works with no computer of yours to keep on, and you do not mind per-seat pricing.",
    "Your company needs enterprise controls such as SSO, audit logs and a HIPAA agreement.",
  ],
  rows: [
    {
      icon: "tag",
      topic: "Price and account",
      openbot: OPENBOT_TEXT.price,
      rival:
        "Free with $50 in credits for 7 days. Then $29.99 a month per active user for 3,000 credits; every active user in the workspace is billed. Top-ups cost $10 per 1,000 credits, and Enterprise is custom.",
    },
    {
      icon: "cpu",
      topic: "Models and plans",
      openbot: OPENBOT_TEXT.models,
      rival:
        "Lindy is model-agnostic — you pick the model for each task, and most major models are available — but you cannot use a ChatGPT or Claude plan that you already pay for, and each task spends credits whose cost varies.",
      better: "openbot",
    },
    {
      icon: "heart",
      topic: "What it does out of the box",
      openbot: OPENBOT_TEXT.pets,
      rival:
        "A general AI assistant with more than 40 skills: inbox and calendar triage, meetings, research and admin routines. Marketing work is yours to describe as routines, not a ready employee.",
      better: "openbot",
    },
    {
      icon: "laptop",
      topic: "Where agents work",
      openbot: "On the computer that runs Whilo, or on a hosted Whilo server in the EU.",
      rival: "On Lindy's own cloud computers, in the United States.",
      better: "openbot",
    },
    {
      icon: "cloud",
      topic: "When your computer is off",
      openbot: OPENBOT_TEXT.offline,
      rival: "Lindy works in its cloud, so no computer of yours must stay on.",
    },
    {
      icon: "phone",
      topic: "Remote access",
      openbot: OPENBOT_TEXT.remote,
      rival: "A web app and mobile access, strongest in Slack and iMessage. Your data sits in Lindy's cloud.",
    },
    {
      icon: "users",
      topic: "Teams",
      openbot: OPENBOT_TEXT.teams,
      rival:
        "One shared AI teammate per workspace, billed per active user. Roles and an admin control what each person can do.",
    },
    {
      icon: "check",
      topic: "Who approves an action",
      openbot:
        "You do, by default. An agent shows a draft and waits for your approval before it sends a message for you, unless you or a routine that you set up tells it to send. Whilo Pets wait for approval on public actions such as posts, DMs and replies.",
      rival:
        "Lindy offers approval gates and can ask before sensitive actions; its docs describe configurable approvals per skill.",
    },
    {
      icon: "puzzle",
      topic: "Integrations",
      openbot: "Agents use MCP servers, plugins from the Whilo catalog, and the tools on the computer that runs them.",
      rival: "3,000+ integrations, plus its own browser and computer use.",
      better: "rival",
    },
    {
      icon: "lock",
      topic: "Your data",
      openbot:
        "Workspaces, chats and files stay in a database on your computer. The provider you choose gets the requests you send. Product analytics, with no chat content, are on by default and linked to your account when you sign in; you can turn them off.",
      rival:
        "Stored in Lindy's cloud in the United States. Its Trust Center lists SOC 2 Type II, and Enterprise adds HIPAA with a signed BAA, SSO and audit logs.",
    },
    {
      icon: "globe",
      topic: "Where you can use it",
      openbot: OPENBOT_TEXT.regions,
      rival: "Worldwide. Lindy's site and support are in English.",
      better: "openbot",
    },
    {
      icon: "devices",
      topic: "Apps",
      openbot: OPENBOT_TEXT.apps,
      rival: "A web app, plus iOS and Android apps and deep Slack and iMessage integrations.",
    },
    {
      icon: "code",
      topic: "Source code",
      openbot: "On GitHub, under the PolyForm Noncommercial License 1.0.0.",
      rival: "A closed service that runs only on Lindy's servers.",
      better: "openbot",
    },
  ],
  intro:
    "Lindy is an AI employee platform: one general AI teammate that lives in Slack, iMessage, email and the browser, with more than 40 skills and scheduled routines. It is strong at inbox, calendar and admin work across a whole team. Whilo also gives you AI agents that do real work, in two forms: Whilo Pets, ready-made marketing employees that create, publish, reply and run tests, and Whilo Dots, a workspace where a team of agents runs on your own computer with the AI plans you choose. The difference is focus and control: Lindy is a generalist billed per seat, and Whilo is built for marketing output, on your hardware, with your models.",
  sections: [
    {
      title: "A generalist assistant, or a marketing employee",
      openbot: OPENBOT_TEXT.pets,
      rival:
        "Lindy positions itself as an AI employee for your whole team. Its 40-plus skills cover inbox triage, calendar management, meeting notes, research and general admin, and it can browse the web and use a computer. Marketing is possible, but you describe the work yourself as skills and routines; Lindy does not ship ready-made marketing employees.",
      better: "openbot",
    },
    {
      title: "Models and what you pay",
      openbot: OPENBOT_TEXT.plansSection,
      rival:
        "Lindy is model-agnostic — you pick the model for each task — and bills in credits. The free plan starts with $50 in credits for 7 days. The Team plan is $29.99 a month per active user for 3,000 credits — every active user in the workspace is billed — and top-ups cost $10 per 1,000 credits. A five-person team pays about $150 a month before any overage. Lindy's pricing page lists larger credit tiers, and Enterprise is custom.",
      better: "openbot",
    },
    {
      title: "Where the work happens",
      openbot: OPENBOT_TEXT.workSection,
      rival:
        "Lindy works in its own cloud: each assistant runs on cloud computers that Lindy operates, so your own machines do not need to stay on. Your data, conversations and files live in Lindy's service.",
      better: "openbot",
    },
    {
      title: "How agents work as a team",
      openbot: OPENBOT_TEXT.teamSection,
      rival:
        "Lindy is one shared AI teammate per workspace. Everyone mentions the same Lindy, and an admin controls what each member can do. There is no team of distinct agents with their own jobs and models.",
      better: "openbot",
    },
    {
      title: "Data and privacy",
      openbot:
        "Whilo keeps workspaces, conversations, attachments and browser data in a SQLite database on the computer that runs it. Whilo keeps no other copy. On a hosted Whilo server, the database is on that server in the EU. An account holds your profile, team memberships, invitations, sign-in sessions, the settings that let devices find each other, and any agent templates that you publish. Product analytics, which never include chat content, are on by default and linked to your account when you sign in; you can turn them off in Settings.",
      rival:
        "Lindy stores your data in its cloud. Its Trust Center lists SOC 2 Type II certification, and the Enterprise plan adds HIPAA with a signed BAA, single sign-on and audit logs. If your company needs those controls, Lindy is the stronger choice.",
    },
  ],
  faq: [
    {
      question: "Is Whilo an alternative to Lindy?",
      answer:
        "Yes, if what you need is marketing work done, or agents on your own computer. Lindy is a general AI assistant for inbox, calendar and admin, billed per seat. Whilo Pets are ready-made marketing employees that create, publish, reply and run tests. Whilo Dots is a workspace where a team of agents runs on your computer with the AI plans you already pay for.",
    },
    {
      question: "Is Whilo cheaper than Lindy?",
      answer:
        "For a team, usually. Lindy bills every active user: $29.99 a month each for 3,000 credits, so five people pay about $150 a month before overage. Whilo is free for noncommercial use, and your agents use the AI plans you already pay for; paid plans and credit packs start at $10.",
    },
    {
      question: "Does Whilo do what Lindy does?",
      answer:
        "Partly. Whilo agents can browse, use a computer, answer in Slack, Discord and Telegram, run routines on a schedule, and manage files and commands on their host. Lindy is stronger as a single general assistant inside iMessage and with a very large skill marketplace; Whilo is stronger for marketing execution and for running a team of specialized agents.",
    },
    {
      question: "Can I use my ChatGPT, Claude or Gemini subscription with Whilo?",
      answer: OPENBOT_TEXT.plansFaq,
    },
    {
      question: "Does Whilo have a Slack integration?",
      answer:
        "Yes. Whilo agents answer in Slack, Discord and Telegram, a routine can send its answers there, and you can connect more than one Slack workspace or Discord server.",
    },
    {
      question: "Is Whilo open source?",
      answer:
        "The desktop app is on GitHub under the PolyForm Noncommercial License 1.0.0, free for noncommercial use; commercial use needs a license. Lindy is closed source.",
    },
    {
      question: "Do agents keep working when my laptop is closed?",
      answer:
        "Yes, with both. Lindy works in its cloud, so no computer of yours must stay on. Whilo agents work on the computer or server that runs Whilo: keep that computer on, or use a hosted Whilo server in the EU, and connect from your laptop or phone.",
    },
  ],
  sources: [
    { label: "Lindy", url: "https://www.lindy.ai/" },
    { label: "Lindy pricing", url: "https://www.lindy.ai/pricing" },
    { label: "Lindy Trust Center", url: "https://trust.lindy.ai/" },
    { label: "Lindy documentation", url: "https://docs.lindy.ai/" },
    { label: "Whilo privacy notes", url: OPENBOT_LINKS.privacy },
    { label: "Whilo source code", url: OPENBOT_LINKS.repository },
  ],
  checkedAt: "2026-11-30",
};
