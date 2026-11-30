import { OPENBOT_LINKS } from "../../lib/landing-links";
import { type Comparison, OPENBOT_TEXT } from "./comparison";

// Every statement about Sintra here is taken from sintra.ai and its pricing page,
// each page used is in `sources`. Prices were read on 2026-11-30 and change often:
// check them again, and move `checkedAt`, whenever this file changes.

export const SINTRA_COMPARISON: Comparison = {
  rival: { name: "Sintra", mark: "sintra" },
  answer:
    "Choose Whilo if you want marketing employees that work with the AI plans you already pay for, keep your data on your own computer, or need a workspace to build your own agent team. Choose Sintra if you want twelve named AI helpers for marketing and admin at a flat subscription, with unlimited team members and a 14-day money-back guarantee.",
  chooseOpenBot: [
    "You already pay for ChatGPT, Claude, Gemini, Grok, Cursor, Cline or Muse Code, and you do not want to pay for model access twice.",
    "Your chats, files and brand data must stay on your own computer, not on a service's servers.",
    "You want a free app with source code you can read, on macOS, Windows and Linux.",
    "You want to build your own team of agents in a workspace, not only pick from a fixed roster.",
    "You need agents that answer in Slack, Discord and Telegram, or run on a schedule.",
  ],
  rivalPlans:
    "One subscription that includes model access in credits: $48.50 a month on monthly billing, $23.60 a month billed quarterly, or $15.60 a month billed yearly, with 250 credits a month and unlimited team members.",
  chooseRival: [
    "You want named AI employees for marketing and admin out of the box, with no setup.",
    "You want one flat price for your whole team — Sintra does not charge per seat.",
    "You want the cheapest entry to the AI-employee idea: the yearly plan works out to $15.60 a month.",
    "You want a 14-day money-back guarantee and do not want to run anything yourself.",
  ],
  rows: [
    {
      icon: "tag",
      topic: "Price and account",
      openbot: OPENBOT_TEXT.price,
      rival:
        "One flat subscription for the workspace: $48.50 a month monthly, $23.60 a month billed quarterly, or $15.60 a month billed yearly. Unlimited team members, 250 credits a month, 14-day money-back guarantee.",
    },
    {
      icon: "cpu",
      topic: "Models and plans",
      openbot: OPENBOT_TEXT.models,
      rival:
        "Sintra includes model access in the subscription and bills it in credits. You cannot bring your own ChatGPT, Claude or other AI plan.",
      better: "openbot",
    },
    {
      icon: "heart",
      topic: "What it does out of the box",
      openbot: OPENBOT_TEXT.pets,
      rival:
        "Twelve named AI employees for marketing, content and admin work, plus more than 1,000 integrations. The roster is fixed; you assign work to the helpers Sintra ships.",
    },
    {
      icon: "laptop",
      topic: "Where agents work",
      openbot: "On the computer that runs Whilo, or on a hosted Whilo server in the EU.",
      rival: "On Sintra's cloud. No computer of yours must stay on.",
      better: "openbot",
    },
    {
      icon: "cloud",
      topic: "When your computer is off",
      openbot: OPENBOT_TEXT.offline,
      rival: "Sintra works in its cloud, so it keeps working while your computer is off.",
    },
    {
      icon: "phone",
      topic: "Remote access",
      openbot: OPENBOT_TEXT.remote,
      rival: "A web app. Your data sits in Sintra's cloud.",
    },
    {
      icon: "users",
      topic: "Teams",
      openbot: OPENBOT_TEXT.teams,
      rival:
        "Unlimited team members on one subscription, all sharing the same twelve AI employees and one credit pool.",
      better: "rival",
    },
    {
      icon: "check",
      topic: "Who approves an action",
      openbot:
        "You do, by default. An agent shows a draft and waits for your approval before it sends a message for you, unless you or a routine that you set up tells it to send. Whilo Pets wait for approval on public actions such as posts, DMs and replies.",
      rival:
        "Sintra's helpers can act through their integrations; the exact approval controls per action are not documented on its public pages.",
    },
    {
      icon: "puzzle",
      topic: "Integrations",
      openbot: "Agents use MCP servers, plugins from the Whilo catalog, and the tools on the computer that runs them.",
      rival: "More than 1,000 integrations, connecting the helpers to the tools you already use.",
      better: "rival",
    },
    {
      icon: "lock",
      topic: "Your data",
      openbot:
        "Workspaces, chats and files stay in a database on your computer. The provider you choose gets the requests you send. Product analytics, with no chat content, are on by default and linked to your account when you sign in; you can turn them off.",
      rival:
        "Stored in Sintra's cloud. Sintra says your data is yours and that it protects your privacy; its public pages do not detail where it is stored or its certifications.",
    },
    {
      icon: "globe",
      topic: "Where you can use it",
      openbot: OPENBOT_TEXT.regions,
      rival: "Worldwide, in more than 100 languages for the content the employees produce.",
    },
    {
      icon: "devices",
      topic: "Apps",
      openbot: OPENBOT_TEXT.apps,
      rival: "A web app. Sintra does not publish desktop or mobile apps.",
      better: "openbot",
    },
    {
      icon: "code",
      topic: "Source code",
      openbot: "On GitHub, under the PolyForm Noncommercial License 1.0.0.",
      rival: "A closed service that runs only on Sintra's servers.",
      better: "openbot",
    },
  ],
  intro:
    "Sintra sells itself as a team of AI employees: twelve named helpers for marketing, content and admin work, a flat subscription with unlimited team members, and more than 1,000 integrations. It is one of the cheapest ways to try the AI-employee idea — the yearly plan works out to $15.60 a month. Whilo takes a different route: Whilo Pets are ready-made marketing employees that create, publish, reply and run tests, and Whilo Dots is a workspace where you build your own team of agents on your computer, with the AI plans you already pay for. The difference is ownership: Sintra gives you a fixed roster in its cloud, and Whilo gives you employees and a workspace you control.",
  sections: [
    {
      title: "A fixed roster, or employees you direct",
      openbot: OPENBOT_TEXT.pets,
      rival:
        "Sintra ships twelve named AI employees — helpers for tasks such as content, social media, SEO and admin — and you hand each one work through the web app. The roster is the product: you do not design new agents, and every workspace shares the same helpers.",
      better: "openbot",
    },
    {
      title: "Models and what you pay",
      openbot: OPENBOT_TEXT.plansSection,
      rival:
        "Sintra bundles model access into the subscription and meters it in credits: 250 credits a month on every plan. Monthly billing is $48.50 a month, quarterly $23.60 a month, and yearly $15.60 a month, with a 14-day money-back guarantee. You cannot connect your own AI plan or API key, so you pay Sintra for model access on top of any AI subscriptions you already have.",
      better: "openbot",
    },
    {
      title: "Where the work happens",
      openbot: OPENBOT_TEXT.workSection,
      rival:
        "Sintra runs in its cloud. Your prompts, brand data and the work the employees produce live on Sintra's servers, and there is no self-hosted or local option.",
      better: "openbot",
    },
    {
      title: "How agents work as a team",
      openbot: OPENBOT_TEXT.teamSection,
      rival:
        "Sintra gives every member of your team unlimited seats on one subscription, but the team of workers is always the same twelve employees. They do not hand specialized work to each other as agents with their own jobs; you assign tasks to helpers.",
      better: "openbot",
    },
    {
      title: "Data and privacy",
      openbot:
        "Whilo keeps workspaces, conversations, attachments and browser data in a SQLite database on the computer that runs it. Whilo keeps no other copy. On a hosted Whilo server, the database is on that server in the EU. An account holds your profile, team memberships, invitations, sign-in sessions, the settings that let devices find each other, and any agent templates that you publish. Product analytics, which never include chat content, are on by default and linked to your account when you sign in; you can turn them off in Settings.",
      rival:
        "Sintra stores your data in its cloud and says that your data is yours and always private. Its public pages do not name where the data is stored, which certifications it holds, or whether it trains on your data — check its terms before you connect client work.",
    },
  ],
  faq: [
    {
      question: "Is Whilo an alternative to Sintra?",
      answer:
        "Yes. Both sell ready-made AI workers for marketing and admin. Sintra gives you twelve named helpers on a flat cloud subscription. Whilo Pets are ready-made marketing employees that create, publish, reply and run tests, and Whilo Dots lets you build your own agent team on your computer.",
    },
    {
      question: "Is Sintra cheaper than Whilo?",
      answer:
        "On the sticker price, the yearly Sintra plan at $15.60 a month is very cheap, and it includes unlimited team members. Whilo is free for noncommercial use, and paid plans and credit packs start at $10 — but Whilo's agents use the AI plans you already pay for, so you do not pay twice for model access.",
    },
    {
      question: "Can I use my own AI subscription with Sintra?",
      answer:
        "No. Sintra bundles model access into its subscription and meters it in credits. Whilo runs Codex with your ChatGPT plan, Claude Code with your Claude plan, and Gemini, Grok, Cursor, Cline and Muse Code with your own accounts.",
    },
    {
      question: "Does Sintra publish to social media for me?",
      answer:
        "Sintra's employees cover social media work through its integrations. Whilo Pets publish to the social networks you connect, reply to comments, and wait for your approval before public actions by default.",
    },
    {
      question: "Is Sintra open source?",
      answer:
        "No. Sintra is a closed web service. Whilo's desktop app is on GitHub under the PolyForm Noncommercial License 1.0.0, free for noncommercial use.",
    },
    {
      question: "Where does Sintra store my data?",
      answer:
        "In Sintra's cloud; its public pages do not say in which country. Whilo keeps your workspaces, chats and files in a database on your own computer, or on a hosted Whilo server in the EU that you choose.",
    },
    {
      question: "Does Sintra have a mobile or desktop app?",
      answer:
        "Sintra is a web app. Whilo has desktop apps for macOS, Windows and Linux, mobile apps for iPhone and Android, and a web app.",
    },
  ],
  sources: [
    { label: "Sintra", url: "https://sintra.ai/" },
    { label: "Sintra pricing", url: "https://sintra.ai/pricing" },
    { label: "Sintra AI employees", url: "https://sintra.ai/ai-employees" },
    { label: "Whilo privacy notes", url: OPENBOT_LINKS.privacy },
    { label: "Whilo source code", url: OPENBOT_LINKS.repository },
  ],
  checkedAt: "2026-11-30",
};
