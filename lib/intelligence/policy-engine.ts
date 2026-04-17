import type { Experience, FabricMode, Role } from "@/types/fabric";
import { resolveRolePolicy, type RolePolicy } from "./role-resolver";

export interface PolicyContext {
  experience: Experience;
  role: Role;
  mode: FabricMode;
  policy: RolePolicy;
  useSafeOnboardingTier: boolean;
  restrictions: string[];
}

export function buildPolicyContext(
  experience: Experience,
  role: Role,
  mode: FabricMode,
): PolicyContext {
  const policy = resolveRolePolicy(role);
  const restrictions: string[] = [];
  const useSafeOnboardingTier = experience === "buddy" || role === "intern";

  if (role === "intern") {
    restrictions.push("Customer identifiers and contact channels are masked for intern tier.");
    restrictions.push("Project signals and privileged analytics are not included in Buddy responses.");
  }
  if (experience === "buddy") {
    restrictions.push("Buddy uses approved onboarding knowledge, metadata, and SOPs.");
  }
  if (mode === "cross_project" && role === "intern") {
    restrictions.push("Cross-project recall is abstracted—no historical customer/project names.");
  }

  return {
    experience,
    role,
    mode,
    policy,
    useSafeOnboardingTier,
    restrictions,
  };
}

export function corpusAllowed(
  policy: RolePolicy,
  sourceType: import("@/types/fabric").SourceType,
): boolean {
  return policy.allowedSourceTypes.includes(sourceType);
}
