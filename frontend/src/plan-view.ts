import type { HomeDeckConfig } from "./types/config";

/** Whether the plan of the home opens in 3D in a layout: what was chosen in Settings, and before any choice 3D only in
 * the layout made of it. Lite always has the simple one. */
export const planIn3d = (chosen: HomeDeckConfig["navigation"]["plan_view"], mode: HomeDeckConfig["view_mode"]): boolean =>
  mode !== "lite" && (chosen ? chosen === "3d" : mode === "plan3d");
