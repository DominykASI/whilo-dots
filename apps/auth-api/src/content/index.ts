// Collection to slug to body. The article page reads this; nothing else does.
// A data comparison is not prose: its page is drawn from the data in
// src/content/compare. The "whilo-vs-*" slugs of /compare are the exception —
// prose pages kept in src/content/seo because the data model cannot express
// them (no rival mark for a VA or a pricing tier).
//
// Kept apart from src/lib so that the registries stay free of JSX and the
// build-time image generator can import them from plain Bun without pulling in a
// renderer.

import type { ProseCollectionId } from "../lib/content-collection";
import { ALTERNATIVES_BODIES } from "./alternatives";
import { ARTICLES_BODIES } from "./articles";
import type { ArticleBody } from "./body";
import { GUIDE_BODIES } from "./guides";
import { NEWS_ARTICLE_BODIES } from "./news";
import { WHILO_VS_BODIES } from "./seo";
import { USE_CASE_BODIES } from "./use-cases";

export const ARTICLE_BODIES: Readonly<Record<ProseCollectionId, Readonly<Record<string, ArticleBody>>>> = {
  news: NEWS_ARTICLE_BODIES,
  guides: GUIDE_BODIES,
  articles: ARTICLES_BODIES,
  compare: WHILO_VS_BODIES,
  alternatives: ALTERNATIVES_BODIES,
  "use-cases": USE_CASE_BODIES,
};
