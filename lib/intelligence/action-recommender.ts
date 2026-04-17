import type { FabricQueryInput } from "@/types/fabric";

export function recommendBuddyActions(input: FabricQueryInput): string[] {
  if (input.mode === "explain_page") {
    return [
      "Review Subject, Status, and Priority against SOP-CS-014 triage expectations.",
      "If Integration_System__c is populated, open the integration runbook checklist.",
      "Document your first troubleshooting step before moving Status from New.",
    ];
  }
  const q = (input.message || "").toLowerCase();
  if (q.includes("escalat")) {
    return [
      "Complete correlation / ID capture (sanitized) per SOP-CS-009.",
      "Confirm Priority matches business impact; notify duty manager if Critical.",
      "Attach attempted runbook steps; escalate to Team Lead for SLA risk within 4 hours.",
    ];
  }
  if (q.includes("next step") || q.includes("what should i do")) {
    return [
      "Classify the case (Data / Integration / Config / Access).",
      "Update Description with evidence and environment (Sandbox vs UAT).",
      "If blocked on stewardship, route to Data steward rather than editing restricted fields.",
    ];
  }
  return [
    "Use “Explain this page” for field-level help tied to metadata.",
    "Ask for a safe example — Buddy will pull approved training patterns only.",
  ];
}
