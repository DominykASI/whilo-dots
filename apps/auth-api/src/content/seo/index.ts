// Slug to body for the prose pages that live under /compare with the "whilo-vs-"
// prefix. Eager, for the reason given in content/news/index.ts: the prose has to
// be in the server's HTML, not arrive after hydration. The data comparisons in
// src/content/compare keep their own registry; this one holds only the prose
// pages, which routes/compare/$slug.tsx picks when COMPARISONS has no entry.

import type { ArticleBody } from "../body";
import { WhiloVsArtisan } from "./whilo-vs-artisan";
import { WhiloVsChatgptAgents } from "./whilo-vs-chatgpt-agents";
import { WhiloVsGumloop } from "./whilo-vs-gumloop";
import { WhiloVsHiringVa } from "./whilo-vs-hiring-a-virtual-assistant";
import { WhiloVsLindy } from "./whilo-vs-lindy";
import { WhiloVsN8n } from "./whilo-vs-n8n";
import { WhiloVsOpenclaw } from "./whilo-vs-openclaw";
import { WhiloVsRelevanceAi } from "./whilo-vs-relevance-ai";

export const WHILO_VS_BODIES: Readonly<Record<string, ArticleBody>> = {
  "whilo-vs-lindy": WhiloVsLindy,
  "whilo-vs-artisan": WhiloVsArtisan,
  "whilo-vs-relevance-ai": WhiloVsRelevanceAi,
  "whilo-vs-gumloop": WhiloVsGumloop,
  "whilo-vs-n8n": WhiloVsN8n,
  "whilo-vs-chatgpt-agents": WhiloVsChatgptAgents,
  "whilo-vs-openclaw": WhiloVsOpenclaw,
  "whilo-vs-hiring-a-virtual-assistant": WhiloVsHiringVa,
};
