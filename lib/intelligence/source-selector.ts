import type { FabricMode } from "@/types/fabric";
import type { RolePolicy } from "./role-resolver";

export function retrievalQueryForMode(
  mode: FabricMode,
  message: string,
  focusedField?: string,
): string {
  const m = message?.trim() || "";
  switch (mode) {
    case "explain_page":
      return `Salesforce Case page purpose fields ${focusedField || ""} metadata help next steps`;
    case "zero_onboarding":
      return `onboarding summary learning path checklist escalation glossary ${m}`;
    case "risk_review":
      return `risks dependencies duplication delays bottlenecks ${m}`;
    case "cross_project":
      return `similar patterns solved before reuse integration ${m}`;
    case "knowledge_capture":
      return `meeting summary decisions KT knowledge ${m}`;
    default:
      return m || "contextual help SOP guidance";
  }
}

export function shouldPreferPatterns(mode: FabricMode, policy: RolePolicy): boolean {
  if (mode === "cross_project") return true;
  if (mode === "risk_review" && policy.canSeeProjectSignals) return false;
  return false;
}
