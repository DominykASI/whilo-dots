// The one list of published articles: long-form SEO pieces — pricing explainers,
// comparisons and roundups — that sit beside the product guides rather than
// inside them. Same shape as the other collections, and read by the same pages,
// feed, sitemap and image generator.
//
// No JSX here, for the same reason `content-collection.ts` holds none. Bodies
// live in src/content/articles.

import { type ContentCollection, publishedFirst } from "./content-collection";
import { NEWS_AUTHOR } from "./news";

export const ARTICLES_COLLECTION: ContentCollection<"articles"> = {
  id: "articles",
  indexRoute: "/articles",
  articleRoute: "/articles/$slug",
  name: "Articles",
  indexTitle: "Whilo articles: AI employees, pricing and agent workspaces",
  indexDescription:
    "Long-form guides on AI employees and agent workspaces: what they cost, when they beat automation tools, and which platforms fit a small business.",
  feedTitle: "Whilo articles",
  backLabel: "All articles",
  moreTitle: "More articles",
  imageEyebrow: "WHILO · ARTICLES",
  articles: publishedFirst([
    {
      slug: "ai-employee-pricing-explained",
      title: "AI Employee Pricing Explained (2026 Costs)",
      description:
        "What AI employees really cost in 2026 — per-seat vs credits vs outcome pricing, real vendor numbers, and how to predict your monthly bill.",
      publishedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "hire-ai-social-media-manager",
      title: "Hire an AI Social Media Manager in 2026",
      description:
        "What an AI social media manager costs and what it actually does — posting, replies, tests, for less than a scheduler subscription.",
      publishedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "best-ai-agents-for-small-business-2026",
      title: "Best AI Agents for Small Business 2026",
      description:
        "Whilo, Lindy, Sintra, Relevance AI, Gumloop, n8n and OpenClaw compared on price, marketing depth, and who each is actually for.",
      publishedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "ai-employees-vs-automation-tools-2026",
      title: "AI Employees vs Automation Tools: 2026 Guide",
      description:
        "AI employees do the work; automation tools move the data. Here's an honest breakdown of when Zapier, n8n, and agent platforms each win.",
      publishedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
  ]),
};
