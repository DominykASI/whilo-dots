// Slug to comparison for /compare. Eager, for the reason given in content/news/index.ts.

import { BEST_AI_AGENT_APPS } from "./best-ai-agent-apps";
import { CHATGPT_DOTS_COMPARISON } from "./chatgpt-dots";
import { CLAUDE_CODE_VS_ANTIGRAVITY } from "./claude-code-vs-antigravity";
import { CLAUDE_COWORK_COMPARISON } from "./claude-cowork";
import { CODEX_VS_CLAUDE_CODE } from "./codex-vs-claude-code";
import type { ComparePage } from "./comparison";
import { CURSOR_VS_CLAUDE_CODE } from "./cursor-vs-claude-code";
import { DEVIN_COMPARISON } from "./devin";
import { GROK_BOT_COMPARISON } from "./grok-bot";
import { GUMLOOP_COMPARISON } from "./gumloop";
import { HERMES_AGENT_COMPARISON } from "./hermes-agent";
import { INSTINCT_COMPARISON } from "./instinct";
import { LINDY_COMPARISON } from "./lindy";
import { MANUS_COMPARISON } from "./manus";
import { MARBLISM_COMPARISON } from "./marblism";
import { MUSE_COMPARISON } from "./muse";
import { N8N_COMPARISON } from "./n8n";
import { OPENCLAW_COMPARISON } from "./openclaw";
import { PAPERCLIP_COMPARISON } from "./paperclip";
import { RELEVANCE_AI_COMPARISON } from "./relevance-ai";
import { SINTRA_COMPARISON } from "./sintra";
import { VIKTOR_COMPARISON } from "./viktor";

export const COMPARISONS: Readonly<Record<string, ComparePage>> = {
  "best-ai-agent-apps": BEST_AI_AGENT_APPS,
  "chatgpt-dots": CHATGPT_DOTS_COMPARISON,
  "claude-code-vs-antigravity": CLAUDE_CODE_VS_ANTIGRAVITY,
  "claude-cowork": CLAUDE_COWORK_COMPARISON,
  "codex-vs-claude-code": CODEX_VS_CLAUDE_CODE,
  "cursor-vs-claude-code": CURSOR_VS_CLAUDE_CODE,
  devin: DEVIN_COMPARISON,
  "grok-bot": GROK_BOT_COMPARISON,
  gumloop: GUMLOOP_COMPARISON,
  "hermes-agent": HERMES_AGENT_COMPARISON,
  instinct: INSTINCT_COMPARISON,
  lindy: LINDY_COMPARISON,
  manus: MANUS_COMPARISON,
  marblism: MARBLISM_COMPARISON,
  muse: MUSE_COMPARISON,
  n8n: N8N_COMPARISON,
  openclaw: OPENCLAW_COMPARISON,
  paperclip: PAPERCLIP_COMPARISON,
  "relevance-ai": RELEVANCE_AI_COMPARISON,
  sintra: SINTRA_COMPARISON,
  viktor: VIKTOR_COMPARISON,
};
