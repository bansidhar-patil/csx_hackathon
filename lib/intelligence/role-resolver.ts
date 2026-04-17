import type { Role } from "@/types/fabric";
import governance from "@/data/governance.json";
import type { SourceType } from "@/types/fabric";

export interface RolePolicy {
  allowedSourceTypes: SourceType[];
  maxPatternDetail: "abstract" | "full";
  canSeeProjectSignals: boolean;
  canSeeCustomerIdentifiers: boolean;
}

const ALL_TYPES = governance.roleCorpus as Record<string, SourceType[]>;

export function resolveRolePolicy(role: Role): RolePolicy {
  const allowedSourceTypes = (ALL_TYPES[role] ?? ALL_TYPES.intern) as SourceType[];
  return {
    allowedSourceTypes,
    maxPatternDetail: role === "intern" ? "abstract" : "full",
    canSeeProjectSignals: role !== "intern",
    canSeeCustomerIdentifiers: role !== "intern",
  };
}
