import type { FabricQueryInput } from "@/types/fabric";
import type { KnowledgeChunk } from "./chunk-index";
import cases from "@/data/cases.json";
import projects from "@/data/projects.json";
import type { CaseRecord } from "@/types/records";
import { maskCaseForRole, maskFreeText } from "./masking";
import type { PolicyContext } from "./policy-engine";

export interface BuiltContext {
  caseRecord?: CaseRecord;
  maskedCase?: Record<string, string>;
  projectName?: string;
  retrievedText: string;
  focusedFieldHelp?: string;
}

export function buildStructuredContext(
  input: FabricQueryInput,
  policyCtx: PolicyContext,
  retrieved: KnowledgeChunk[],
): BuiltContext {
  const proj = projects.projects.find((p) => p.id === input.projectId);
  const c = cases.cases.find((x) => x.id === input.caseId);

  let maskedCase: Record<string, string> | undefined;
  let caseRecord = c;

  if (c) {
    const m = maskCaseForRole(c, policyCtx.role);
    maskedCase = m.masked;
    if (!policyCtx.policy.canSeeCustomerIdentifiers) {
      caseRecord = { ...c, ...maskedCase } as CaseRecord;
    }
  }

  const retrievedText = retrieved
    .map((ch) => `[${ch.sourceType}] ${ch.title}:\n${maskFreeText(ch.text, policyCtx.role)}`)
    .join("\n\n---\n\n");

  let focusedFieldHelp: string | undefined;
  if (input.focusedField) {
    const chunk = retrieved.find(
      (k) => k.tags.includes(input.focusedField!) || k.text.includes(input.focusedField!),
    );
    focusedFieldHelp = chunk?.text;
  }

  return {
    caseRecord: caseRecord ?? undefined,
    maskedCase,
    projectName: proj?.name,
    retrievedText,
    focusedFieldHelp,
  };
}
