// Slug to guide body, on the same terms as the news bodies: eager, so the prose
// is in the server's HTML rather than arriving after hydration.

import type { ArticleBody } from "../body";
import { AgenticAIDefinition } from "./agentic-ai-definition";
import { AIAgentsExamples } from "./ai-agents-examples";
import { AIAgentsVsAgenticAI } from "./ai-agents-vs-agentic-ai";
import { AIWorkspaceVsChat } from "./ai-workspace-vs-chat";
import { ImportGrokBotAgents } from "./import-grok-bot-agents";
import { ImportHermesAgents } from "./import-hermes-agents";
import { InstallWhiloVPS } from "./install-whilo-vps";
import { WhatAreAIAgents } from "./what-are-ai-agents";
import { OpenBot101 } from "./whilo-101";
import { WhiloHostedServers } from "./whilo-hosted-servers";
import { WhiloMarketplace } from "./whilo-marketplace";
import { WtfIsOpenBot } from "./wtf-is-whilo";

export const GUIDE_BODIES: Readonly<Record<string, ArticleBody>> = {
  "ai-workspace-vs-chat": AIWorkspaceVsChat,
  "install-whilo-vps": InstallWhiloVPS,
  "import-hermes-agents": ImportHermesAgents,
  "import-grok-bot-agents": ImportGrokBotAgents,
  "ai-agents-examples": AIAgentsExamples,
  "ai-agents-vs-agentic-ai": AIAgentsVsAgenticAI,
  "agentic-ai-definition": AgenticAIDefinition,
  "what-are-ai-agents": WhatAreAIAgents,
  "whilo-101": OpenBot101,
  "whilo-hosted-servers": WhiloHostedServers,
  "whilo-marketplace": WhiloMarketplace,
  "wtf-is-whilo": WtfIsOpenBot,
};
