import { olderDaysRoute } from "@daviddef/archive-kit/lib/wn-routes.js";
import WhatsNewDay from "@daviddef/archive-kit/components/WhatsNewDay.astro";
import { pulse, wnPlan } from "../../lib/pulse.js";
export const { getStaticPaths, GET } = olderDaysRoute(pulse, { Day: WhatsNewDay, atlasId: "blazevic", plan: wnPlan });
