// The questions each use-case page asks, in one plain module so the article
// route can build FAQPage JSON-LD from the same text the body shows. No JSX
// here: `head` imports this without pulling in the bodies.

import type { LandingQuestion } from "../../lib/landing-faq";

export const AGENCY_FAQ: readonly LandingQuestion[] = [
  {
    question: "How many clients can one Whilo plan cover?",
    answer:
      "Team Pro is $149/mo flat with 10 seats and 50,000 credits — enough for a small roster where each client gets a Pet with its own brand memory. Scale to Team Ultra at $499/mo as the roster grows. There is no per-seat charge.",
  },
  {
    question: "Can clients see what the Pet did?",
    answer:
      "Yes — that is the point of the action log. Every action an agent takes is recorded, so the account manager can review exactly what shipped for a client and when. Public actions wait for approval by default.",
  },
  {
    question: "Does Whilo replace account managers?",
    answer:
      "No — it replaces the execution layer under them. Strategy, client relationships, creative direction and final approval stay human. The Pet drafts, schedules, replies and reports; the account manager reviews and directs.",
  },
  {
    question: "What does a Pet need to learn a client's brand?",
    answer:
      "Brand memory: the client's voice, colors, guidelines and past campaigns, set once per Pet. From there it creates on-brand content, publishes to the connected networks and drafts replies for approval.",
  },
];

export const ECOMMERCE_FAQ: readonly LandingQuestion[] = [
  {
    question: "Which social networks can a Whilo Pet publish to?",
    answer:
      "Pets publish through Whilo's social integrations — about 27 providers including Instagram, TikTok, Facebook, X, LinkedIn and more. You connect the store's accounts once; the Pet schedules and publishes from then on.",
  },
  {
    question: "Can the Pet answer customer comments?",
    answer:
      "It drafts replies to comments across connected channels, and public replies wait for your approval by default — so nothing goes out with your store's name on it without a human yes.",
  },
  {
    question: "What happens during a product launch?",
    answer:
      "Set a routine for launch week: the Pet turns the campaign assets into posts, reels scripts and stories, schedules them across channels, drafts announcement copy and flags anything that needs your decision — like discount or refund terms.",
  },
  {
    question: "How much does it cost to run a store's marketing?",
    answer:
      "Pro+ at $39/mo covers the daily loop for a single store — content, replies, scheduling, reports. Max at $99/mo suits multi-brand operations. You see the estimated cost before each action the Pet takes.",
  },
];

export const CLINIC_FAQ: readonly LandingQuestion[] = [
  {
    question: "Is Whilo compliant with health advertising rules?",
    answer:
      "Whilo is not a HIPAA-covered service and does not give medical or legal advice. What it offers is marketing execution with human approval: every public post and patient-facing reply waits for your review, and you load your practice's compliance constraints as brand rules. The approval gate is the feature.",
  },
  {
    question: "What can a Pet safely do for a clinic?",
    answer:
      "Educational content — 'what to expect' explainers, myth-vs-fact posts — review responses, reactivation drafts for lapsed patients and internal reports. Anything clinical or patient-facing stays with your team.",
  },
  {
    question: "Can the Pet handle patient messages?",
    answer:
      "It can draft replies on connected channels, but patient-facing communication should stay human — and it does, because public replies wait for approval. Use it for the draft, keep the send for staff who know the patient.",
  },
  {
    question: "Which plan fits a single practice?",
    answer:
      "Pro+ at $39/mo is enough for one practice's marketing loop. The approval-on-everything-public model means the front desk or owner reviews before anything ships — which is exactly what regulated marketing needs.",
  },
];

export const INFOPRODUTOR_FAQ: readonly LandingQuestion[] = [
  {
    question: "Can a Pet really repurpose my content?",
    answer:
      "Yes — that is its core loop. Feed it a podcast, a webinar or a long post and it drafts the clips, carousels, threads and email subject lines in your voice, on a schedule you set. You approve what ships.",
  },
  {
    question: "Will it sound like me or like AI slop?",
    answer:
      "It keeps your voice, past launches and brand data as memory, so output stays consistent — but platforms are suppressing mass AI content, and Whilo does not promise viral or guaranteed sales. The honest pitch is consistency: the audience hears from you every day, not twice a month.",
  },
  {
    question: "What about between launches?",
    answer:
      "That is where routines earn their keep: the Pet keeps the audience warm with educational posts, comment replies and behind-the-scenes content during quiet weeks, so the next launch does not start from zero.",
  },
  {
    question: "Which plan fits a creator running launches?",
    answer:
      "Pro+ at $39/mo covers a single creator's daily loop. Ultra at $249/mo fits creators running continuous launches, multiple funnels or a small team — the Pet scales with the calendar, not your headcount.",
  },
];

export const SOLO_DEV_FAQ: readonly LandingQuestion[] = [
  {
    question: "Do I need both Whilo Dots and Pets?",
    answer:
      "Most solo devs end up using both: Dots wraps the coding agents you already pay for — Codex, Claude Code, Grok — into a persistent workspace with routines, while Pets handle the marketing side: changelog to posts, demo scripts, community replies, launch checklists.",
  },
  {
    question: "Can I use the AI plans I already have?",
    answer:
      "Yes — that is the point of BYO models. Dots runs Codex with your ChatGPT plan, Claude Code with your Claude plan, Gemini with your Google AI plan, or OpenCode's free models. You are not paying twice for intelligence.",
  },
  {
    question: "What does 'build in public' automation look like?",
    answer:
      "A morning routine: the Pet checks the repo changelog, drafts the launch post and a three-channel announcement, and schedules it. You review in the approval queue over coffee. The agent workspace continues the build task overnight.",
  },
  {
    question: "How much does it cost a solo developer?",
    answer:
      "The $10/mo entry genuinely covers a solo dev's marketing loop, and the Dots desktop app is free for personal use — a commercial license is only needed once revenue starts. Total cost can stay near zero until the product earns.",
  },
];

export const SMALL_TEAM_FAQ: readonly LandingQuestion[] = [
  {
    question: "What is the cheapest way to get marketing output for a small team?",
    answer:
      "Whilo Team Pro at $149/mo flat: 10 seats, 50,000 credits, no per-seat pricing. That is a fraction of one junior marketing hire — who would still only work business hours.",
  },
  {
    question: "Can the whole team share one Whilo plan?",
    answer:
      "Yes — Team plans include seats for the people who need them, and agents work in shared channels where humans and Pets see the same threads. Roles set which agents each member can view, chat with or manage.",
  },
  {
    question: "How do approvals work for a team?",
    answer:
      "Per action type: auto-approve internal reports and drafts, gate everything public. The founder can approve posts from their phone; the Pet does the overnight work and files it in the log either way.",
  },
  {
    question: "When should a small team hire instead?",
    answer:
      "When the work needs judgment the Pet cannot hold: brand strategy, budget decisions, the creative direction layer, and final calls on anything public that is genuinely ambiguous. The Pet runs the execution; the team keeps the strategy.",
  },
];

export const USE_CASE_FAQS: Readonly<Record<string, readonly LandingQuestion[]>> = {
  "marketing-agency": AGENCY_FAQ,
  ecommerce: ECOMMERCE_FAQ,
  "clinic-aesthetics": CLINIC_FAQ,
  infoprodutor: INFOPRODUTOR_FAQ,
  "solo-developer": SOLO_DEV_FAQ,
  "small-team": SMALL_TEAM_FAQ,
};
