import type { ArticleBody } from "../body";
import { AiEmployeePricingExplained } from "./ai-employee-pricing-explained";
import { AiEmployeesVsAutomationTools } from "./ai-employees-vs-automation-tools-2026";
import { BestAiAgentsForSmallBusiness } from "./best-ai-agents-for-small-business-2026";
import { HireAiSocialMediaManager } from "./hire-ai-social-media-manager";

export const ARTICLES_BODIES: Readonly<Record<string, ArticleBody>> = {
  "ai-employee-pricing-explained": AiEmployeePricingExplained,
  "hire-ai-social-media-manager": HireAiSocialMediaManager,
  "best-ai-agents-for-small-business-2026": BestAiAgentsForSmallBusiness,
  "ai-employees-vs-automation-tools-2026": AiEmployeesVsAutomationTools,
};
