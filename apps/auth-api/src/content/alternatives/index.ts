import type { ArticleBody } from "../body";
import { BestAgentWorkspace } from "./best-agent-workspace";
import { BestAiEmployees } from "./best-ai-employees";
import { BestAiSdr } from "./best-ai-sdr";
import { LindyAlternatives } from "./lindy-alternatives";
import { N8nAlternatives } from "./n8n-alternatives";

export const ALTERNATIVES_BODIES: Readonly<Record<string, ArticleBody>> = {
  "best-ai-employees": BestAiEmployees,
  "best-ai-sdr": BestAiSdr,
  "best-agent-workspace": BestAgentWorkspace,
  "lindy-alternatives": LindyAlternatives,
  "n8n-alternatives": N8nAlternatives,
};
