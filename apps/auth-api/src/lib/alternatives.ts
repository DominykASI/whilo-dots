// The one list of published alternatives pages: "best X" roundups where Whilo is
// one honest entry among real competitors. Same shape as the news and guides
// registries, and read by the same pages, feed, sitemap and image generator.
//
// No JSX here, for the same reason `content-collection.ts` holds none. Bodies
// live in src/content/alternatives.

import { type ContentCollection, publishedFirst } from "./content-collection";
import { NEWS_AUTHOR } from "./news";

export const ALTERNATIVES_COLLECTION: ContentCollection<"alternatives"> = {
  id: "alternatives",
  indexRoute: "/alternatives",
  articleRoute: "/alternatives/$slug",
  name: "Alternatives",
  indexTitle: "AI employee and agent workspace alternatives, compared",
  indexDescription:
    "Honest roundups of AI employee platforms, AI SDRs and agent workspaces: what each one costs, who it is for, and where Whilo fits.",
  feedTitle: "Whilo alternatives",
  backLabel: "All alternatives",
  moreTitle: "More alternatives",
  imageEyebrow: "WHILO · ALTERNATIVES",
  articles: publishedFirst([
    {
      slug: "best-ai-employees",
      title: "The Best AI Employee Platforms in 2026 — and Who Each Is For",
      description:
        "Lindy, Sintra, Marblism, Whilo and more, compared on price, marketing depth and whether you hire an agent or build one. Verified pricing, November 2026.",
      publishedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "best-ai-sdr",
      title: "AI SDR Alternatives in 2026: Artisan, 11x and Cheaper Options",
      description:
        "AI SDRs range from ~$36k/yr to ~$1.5k/mo. Compare Artisan, 11x and mid-tier options — including doing outbound with a $39/mo marketing employee instead.",
      publishedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "best-agent-workspace",
      title: "The Best AI Agent Workspaces in 2026",
      description:
        "Relevance AI, Gumloop, n8n, OpenBot and Whilo Dots compared: persistent agents, hosted computers, pricing and who each workspace is actually for.",
      publishedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "lindy-alternatives",
      title: "Lindy Alternatives in 2026: Cheaper and More Marketing-Focused",
      description:
        "Lindy costs $29.99 per seat. Cheaper AI employee alternatives — Sintra, Marblism, Whilo — plus an honest case for when Lindy is still the right pick.",
      publishedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "n8n-alternatives",
      title: "n8n Alternatives for AI Agent Automation in 2026",
      description:
        "n8n is great for workflows, but AI agents need memory, persistence and computers. Compare Whilo Dots, Relevance AI and Gumloop — and when to stay on n8n.",
      publishedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
  ]),
};
