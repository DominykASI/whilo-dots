import { OPENBOT_LINKS } from "../../lib/landing-links";
import { type Comparison, OPENBOT_TEXT } from "./comparison";

// Every statement about Marblism here is taken from marblism.com and its pricing
// page, each page used is in `sources`. Prices were read on 2026-11-30 and change
// often: check them again, and move `checkedAt`, whenever this file changes.

export const MARBLISM_COMPARISON: Comparison = {
  rival: { name: "Marblism", mark: "marblism" },
  answer:
    "Choose Whilo if you want marketing employees that work with the AI plans you already pay for, keep your data on your own computer, or need a workspace to build your own agent team. Choose Marblism if you want seven named AI employees for marketing and operations at one flat price, with unlimited team members and no per-seat billing.",
  chooseOpenBot: [
    "You already pay for ChatGPT, Claude, Gemini, Grok, Cursor, Cline or Muse Code, and you do not want to pay for model access twice.",
    "Your chats, files and brand data must stay on your own computer, not on a service's servers.",
    "You want a free app with source code you can read, on macOS, Windows and Linux.",
    "You want to build your own team of agents in a workspace, not only pick from a fixed roster.",
  ],
  rivalPlans:
    "One flat subscription that includes the AI employees and their model access: $44 a month on monthly billing, or $24 a month billed yearly, with unlimited team members.",
  chooseRival: [
    "You want named AI employees for marketing and operations out of the box, with no setup.",
    "You want one flat price for your whole team — Marblism does not charge per seat.",
    "You want the simplest possible entry to the AI-employee idea: one subscription, all seven employees.",
    "You do not want to run or configure anything yourself.",
  ],
  rows: [
    {
      icon: "tag",
      topic: "Price and account",
      openbot: OPENBOT_TEXT.price,
      rival:
        "One flat subscription for the workspace: $44 a month on monthly billing, or $24 a month billed yearly. Every plan includes all seven AI employees and unlimited team members.",
    },
    {
      icon: "cpu",
      topic: "Models and plans",
      openbot: OPENBOT_TEXT.models,
      rival:
        "Marblism bundles model access into the subscription. You cannot bring your own ChatGPT, Claude or other AI plan.",
      better: "openbot",
    },
    {
      icon: "heart",
      topic: "What it does out of the box",
      openbot: OPENBOT_TEXT.pets,
      rival:
        "Seven named AI employees for marketing and operations work — content, ads, SEO, email and more — that you assign goals to. The roster is fixed.",
    },
    {
      icon: "laptop",
      topic: "Where agents work",
      openbot: "On the computer that runs Whilo, or on a hosted Whilo server in the EU.",
      rival: "On Marblism's cloud. No computer of yours must stay on.",
      better: "openbot",
    },
    {
      icon: "cloud",
      topic: "When your computer is off",
      openbot: OPENBOT_TEXT.offline,
      rival: "Marblism works in its cloud, so it keeps working while your computer is off.",
    },
    {
      icon: "phone",
      topic: "Remote access",
      openbot: OPENBOT_TEXT.remote,
      rival: "A web app. Your data sits in Marblism's cloud.",
    },
    {
      icon: "users",
      topic: "Teams",
      openbot: OPENBOT_TEXT.teams,
      rival: "Unlimited team members on one subscription, all sharing the same seven AI employees.",
      better: "rival",
    },
    {
      icon: "check",
      topic: "Who approves an action",
      openbot:
        "You do, by default. An agent shows a draft and waits for your approval before it sends a message for you, unless you or a routine that you set up tells it to send. Whilo Pets wait for approval on public actions such as posts, DMs and replies.",
      rival: "Marblism describes approval gates: the employees ask before they take actions you want to review.",
    },
    {
      icon: "puzzle",
      topic: "Integrations",
      openbot: "Agents use MCP servers, plugins from the Whilo catalog, and the tools on the computer that runs them.",
      rival:
        "Connections to the marketing and business tools the employees need, such as social platforms, ad accounts and analytics.",
      better: "rival",
    },
    {
      icon: "lock",
      topic: "Your data",
      openbot:
        "Workspaces, chats and files stay in a database on your computer. The provider you choose gets the requests you send. Product analytics, with no chat content, are on by default and linked to your account when you sign in; you can turn them off.",
      rival:
        "Stored in Marblism's cloud. Its public pages do not detail where the data is stored or its certifications.",
    },
    {
      icon: "globe",
      topic: "Where you can use it",
      openbot: OPENBOT_TEXT.regions,
      rival: "Worldwide, in the languages the employees support for the content they produce.",
    },
    {
      icon: "devices",
      topic: "Apps",
      openbot: OPENBOT_TEXT.apps,
      rival: "A web app. Marblism does not publish desktop or mobile apps.",
      better: "openbot",
    },
    {
      icon: "code",
      topic: "Source code",
      openbot: "On GitHub, under the PolyForm Noncommercial License 1.0.0.",
      rival: "A closed service that runs only on Marblism's servers.",
      better: "openbot",
    },
  ],
  intro:
    "Marblism sells a team of AI employees: seven named workers for marketing and operations — content, ads, SEO, email and more — that you give goals to, on one flat subscription with unlimited team members. It is built for founders and small teams who want marketing output without hiring. Whilo takes the same idea further in two directions: Whilo Pets are ready-made marketing employees that create, publish, reply and run tests, and Whilo Dots is a workspace where you build your own agent team on your computer, with the AI plans you already pay for. The difference is ownership: Marblism gives you a fixed roster in its cloud, and Whilo gives you employees and a workspace you control.",
  sections: [
    {
      title: "A fixed roster, or employees you direct",
      openbot: OPENBOT_TEXT.pets,
      rival:
        "Marblism ships seven named AI employees for marketing and operations work. You give each one a goal, and it works toward it through its connected tools. The roster is the product: you do not design new agents, and every customer gets the same seven.",
      better: "openbot",
    },
    {
      title: "Models and what you pay",
      openbot: OPENBOT_TEXT.plansSection,
      rival:
        "Marblism bundles model access into the subscription: $44 a month on monthly billing, or $24 a month billed yearly, with unlimited team members included. You cannot connect your own AI plan or API key, so you pay Marblism for model access on top of any AI subscriptions you already have.",
      better: "openbot",
    },
    {
      title: "Where the work happens",
      openbot: OPENBOT_TEXT.workSection,
      rival:
        "Marblism runs in its cloud. Your prompts, brand data and the work the employees produce live on Marblism's servers, and there is no self-hosted or local option.",
      better: "openbot",
    },
    {
      title: "How agents work as a team",
      openbot: OPENBOT_TEXT.teamSection,
      rival:
        "Marblism gives unlimited team members on one subscription, but the workers are always the same seven employees. They pursue the goals you set rather than handing specialized parts of a task to each other as agents with their own jobs.",
      better: "openbot",
    },
    {
      title: "Approvals and responsibility",
      openbot:
        "Whilo agents show a draft before they send a message for you. They send it after you approve it, or when you or a routine that you set up tells them to send. Before a payment, an agent reads back the item, price and total and asks you to confirm. A new agent has Full access: it does not ask before it runs a command. Set an agent to Ask first, and that agent asks you first; you answer in the chat or from a notification on your phone.",
      rival:
        "Marblism describes approval gates so the employees check with you before actions you want to review. Its public pages do not document the approval model per action in detail.",
    },
    {
      title: "Data and privacy",
      openbot:
        "Whilo keeps workspaces, conversations, attachments and browser data in a SQLite database on the computer that runs it. Whilo keeps no other copy. On a hosted Whilo server, the database is on that server in the EU. An account holds your profile, team memberships, invitations, sign-in sessions, the settings that let devices find each other, and any agent templates that you publish. Product analytics, which never include chat content, are on by default and linked to your account when you sign in; you can turn them off in Settings.",
      rival:
        "Marblism stores your data in its cloud. Its public pages do not name where the data is stored, which certifications it holds, or whether it trains on your data — check its terms before you connect client work.",
    },
  ],
  faq: [
    {
      question: "Is Whilo an alternative to Marblism?",
      answer:
        "Yes. Both sell ready-made AI workers for marketing and operations. Marblism gives you seven named employees on a flat cloud subscription. Whilo Pets are ready-made marketing employees that create, publish, reply and run tests, and Whilo Dots lets you build your own agent team on your computer.",
    },
    {
      question: "Is Marblism cheaper than Whilo?",
      answer:
        "Marblism's yearly plan at $24 a month is a simple flat price with unlimited team members. Whilo is free for noncommercial use, and paid plans and credit packs start at $10 — but Whilo's agents use the AI plans you already pay for, so you do not pay twice for model access.",
    },
    {
      question: "Can I use my own AI subscription with Marblism?",
      answer:
        "No. Marblism bundles model access into its subscription. Whilo runs Codex with your ChatGPT plan, Claude Code with your Claude plan, and Gemini, Grok, Cursor, Cline and Muse Code with your own accounts.",
    },
    {
      question: "Does Marblism charge per seat?",
      answer:
        "No — every Marblism plan includes unlimited team members on one subscription. Whilo also does not charge per agent seat in the same way: you pay for plans and credits, and agents use the AI plans you already have.",
    },
    {
      question: "Is Marblism open source?",
      answer:
        "No. Marblism is a closed web service. Whilo's desktop app is on GitHub under the PolyForm Noncommercial License 1.0.0, free for noncommercial use.",
    },
    {
      question: "Where does Marblism store my data?",
      answer:
        "In Marblism's cloud; its public pages do not say in which country. Whilo keeps your workspaces, chats and files in a database on your own computer, or on a hosted Whilo server in the EU that you choose.",
    },
    {
      question: "Does Marblism have a mobile or desktop app?",
      answer:
        "Marblism is a web app. Whilo has desktop apps for macOS, Windows and Linux, mobile apps for iPhone and Android, and a web app.",
    },
  ],
  sources: [
    { label: "Marblism", url: "https://marblism.com/" },
    { label: "Marblism pricing", url: "https://marblism.com/pricing" },
    { label: "Marblism AI employees", url: "https://marblism.com/ai-employees" },
    { label: "Whilo privacy notes", url: OPENBOT_LINKS.privacy },
    { label: "Whilo source code", url: OPENBOT_LINKS.repository },
  ],
  checkedAt: "2026-11-30",
};
