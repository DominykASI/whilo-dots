import type { ArticleBody } from "../body";
import { ClinicAesthetics } from "./clinic-aesthetics";
import { Ecommerce } from "./ecommerce";
import { Infoprodutor } from "./infoprodutor";
import { MarketingAgency } from "./marketing-agency";
import { SmallTeam } from "./small-team";
import { SoloDeveloper } from "./solo-developer";

export const USE_CASE_BODIES: Readonly<Record<string, ArticleBody>> = {
  "marketing-agency": MarketingAgency,
  ecommerce: Ecommerce,
  "clinic-aesthetics": ClinicAesthetics,
  infoprodutor: Infoprodutor,
  "solo-developer": SoloDeveloper,
  "small-team": SmallTeam,
};
