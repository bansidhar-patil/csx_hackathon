import type { FabricQueryInput } from "@/types/fabric";
import type { BuiltContext } from "./context-builder";
import type { PolicyContext } from "./policy-engine";

export interface ComposedPrompt {
  system: string;
  user: string;
}

export function composePrompt(
  input: FabricQueryInput,
  policyCtx: PolicyContext,
  ctx: BuiltContext,
): ComposedPrompt {
  const systemParts = [
    "You are CSX AI Delivery Fabric — a governed enterprise copilot.",
    `Experience: ${input.experience}. Role: ${input.role}. Mode: ${input.mode}.`,
    "Ground answers ONLY in the provided CONTEXT. If data is missing, say what is restricted and why.",
    policyCtx.useSafeOnboardingTier
      ? "Intern/Buddy tier: never invent customer facts; prefer SOPs, metadata, and safe examples."
      : "Team tier: you may synthesize delivery insights from signals and patterns.",
  ];

  const userParts = [
    ctx.projectName ? `Project: ${ctx.projectName} (${input.projectId})` : "",
    ctx.caseRecord
      ? `Case context (may be masked): ${JSON.stringify(ctx.maskedCase ?? ctx.caseRecord)}`
      : "",
    input.focusedField ? `Focused field: ${input.focusedField}` : "",
    `User message: ${input.message || "(no message — follow mode instructions)"}`,
    `CONTEXT:\n${ctx.retrievedText}`,
  ];

  return {
    system: systemParts.join("\n"),
    user: userParts.filter(Boolean).join("\n"),
  };
}
