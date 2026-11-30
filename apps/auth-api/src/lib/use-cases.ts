// The one list of published use-case pages: job-to-be-done landing pages for
// the teams Whilo serves — agencies, stores, clinics, creators, developers and
// small teams. Same shape as the other collections, read by the same pages,
// feed, sitemap and image generator.
//
// No JSX here, for the same reason `content-collection.ts` holds none. Bodies
// live in src/content/use-cases.

import { type ContentCollection, publishedFirst } from "./content-collection";
import { NEWS_AUTHOR } from "./news";

export const USE_CASES_COLLECTION: ContentCollection<"use-cases"> = {
  id: "use-cases",
  indexRoute: "/use-cases",
  articleRoute: "/use-cases/$slug",
  name: "Use cases",
  indexTitle: "What Whilo does for your team",
  indexDescription:
    "Whilo for marketing agencies, e-commerce brands, clinics, infoproducers, solo developers and small teams: a day in the life of an AI marketing employee.",
  feedTitle: "Whilo use cases",
  backLabel: "All use cases",
  moreTitle: "More use cases",
  imageEyebrow: "WHILO · USE CASES",
  articles: publishedFirst([
    {
      slug: "marketing-agency",
      title: "Whilo for Marketing Agencies: Scale Client Work Without Headcount",
      description:
        "Give every client dedicated AI marketing employees — content, publishing, replies, reports — on one plan with no per-seat pricing. From $149/mo Team.",
      publishedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "ecommerce",
      title: "Whilo for E-commerce: Always-On Social, Replies and Content",
      description:
        "AI marketing employees for online stores — daily content, comment replies, launch announcements and promo tests across Instagram, TikTok and 20+ networks.",
      publishedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "clinic-aesthetics",
      title: "Whilo for Clinics and Aesthetics Practices",
      description:
        "AI marketing employees for clinics and aesthetics studios — educational content, review replies and reactivation campaigns, with approval on everything public.",
      publishedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "infoprodutor",
      title: "Whilo for Infoproducers and Creators",
      description:
        "AI marketing employees for course creators and influencers — repurpose content across platforms, engage comments, tease launches and keep the audience warm.",
      publishedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "solo-developer",
      title: "Whilo for Solo Developers: Ship the Product, Hire the Marketing",
      description:
        "Indie hackers: your coding agents write the product, Whilo Pets do the marketing — launches, demos, changelogs and community replies. From $10/mo.",
      publishedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "small-team",
      title: "Whilo for Small Teams: One Plan, a Whole Agent Workforce",
      description:
        "Small teams get marketing output without marketing headcount — Whilo Pets for execution, Dots for custom agent workflows, shared channels and approvals.",
      publishedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
  ]),
};
