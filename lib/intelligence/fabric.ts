import type {
  Badge,
  FabricQueryInput,
  FabricQueryResult,
  FabricStructured,
} from "@/types/fabric";
import { buildPolicyContext } from "./policy-engine";
import { createTrace, pushTrace } from "./trace";
import { retrievalQueryForMode, shouldPreferPatterns } from "./source-selector";
import { retrieve } from "./retrieval-service";
import { buildStructuredContext } from "./context-builder";
import { composePrompt } from "./prompt-composer";
import { generateAnswer } from "./answer-generator";
import { recommendBuddyActions } from "./action-recommender";
import {
  abstractPatternsForIntern,
  analyzeProjectSignals,
} from "./insight-analyzer";
import projects from "@/data/projects.json";
import sops from "@/data/sops.json";
import { maskCaseForRole } from "./masking";
import cases from "@/data/cases.json";

function buildZeroOnboarding(
  projectId: string,
  role: FabricQueryInput["role"],
  message: string,
): FabricStructured {
  const proj = projects.projects.find((p) => p.id === projectId);
  const sopRefs = sops.documents.map((d) => d.title);
  const onboarding = {
    summary: `${proj?.name ?? "CSX project"} — ${proj?.phase ?? "active"} phase. Delivery fabric provides shared memory, governed retrieval, and role-aware copilots.`,
    roleTasks:
      role === "intern"
        ? [
            "Complete Case triage warm-up using Buddy on a sandbox record.",
            "Memorize escalation checklist (SOP-CS-009) and masking rules.",
            "Shadow one integration stall triage with placeholders only.",
          ]
        : [
            "Review risk signals and dependency health on the project dashboard.",
            "Confirm duplication watchlist items are assigned.",
            "Approve knowledge-capture summaries before promotion to onboarding tier.",
          ],
    learningPath: [
      "Salesforce Case lifecycle & metadata primer",
      "Integration runbook: PendingSync vs Error",
      "Governance: intern-safe corpus vs privileged signals",
      "Cross-project pattern reuse workshop",
    ],
    keyTerms: [
      { term: "PendingSync", definition: "Retryable integration state — document correlation evidence." },
      { term: "Canonical Order", definition: "Normalized payload between SAP and Salesforce." },
      { term: "Fabric trace", definition: "Auditable path: retrieve → policy → mask → compose → answer." },
    ],
    firstWeekChecklist: [
      "Attend KT session or run Zero-Onboarding pack",
      "File a practice Case in sandbox with masked data",
      "Read SOP-CS-014 and SOP-CS-009",
      "Pair on one escalation simulation",
    ],
    escalation: [
      "SLA risk < 4h → Team Lead + duty manager (Critical)",
      "Schema or contract ambiguity → Architect + Data steward",
      "Executive visibility → Manager + customer success template",
    ],
    sopRefs,
  };
  if (message?.trim()) {
    onboarding.summary += ` Focus: ${message.trim()}.`;
  }
  return { onboarding };
}

export async function executeFabricQuery(
  input: FabricQueryInput,
): Promise<FabricQueryResult> {
  const trace = createTrace();
  pushTrace(trace, "init", `trace=${input.clientTraceId ?? "n/a"} experience=${input.experience}`);

  const policyCtx = buildPolicyContext(input.experience, input.role, input.mode);
  pushTrace(trace, "policy", `allowed corpora: ${policyCtx.policy.allowedSourceTypes.join(", ")}`);

  let structured: FabricStructured = {};

  if (input.mode === "zero_onboarding") {
    structured = buildZeroOnboarding(input.projectId, input.role, input.message || "");
  }

  if (input.mode === "risk_review" && input.experience === "copilot") {
    structured = { ...structured, ...analyzeProjectSignals(policyCtx.policy) };
  }

  if (input.mode === "cross_project") {
    if (input.role === "intern") {
      structured = {
        ...structured,
        patterns: abstractPatternsForIntern(),
      };
    } else {
      structured = { ...structured, ...analyzeProjectSignals(policyCtx.policy) };
    }
  }

  const query = retrievalQueryForMode(input.mode, input.message || "", input.focusedField);
  const preferPatterns = shouldPreferPatterns(input.mode, policyCtx.policy);
  const { chunks, sources } = retrieve({
    query,
    policy: policyCtx.policy,
    projectId: input.projectId,
    preferPatterns,
    topK: input.mode === "cross_project" ? 8 : 6,
  });
  pushTrace(
    trace,
    "retrieve",
    `selected ${chunks.length} chunks: ${chunks.map((c) => c.sourceType).join(", ")}`,
  );

  const ctx = buildStructuredContext(input, policyCtx, chunks);
  pushTrace(trace, "context", `project=${ctx.projectName ?? "n/a"} case=${input.caseId ?? "n/a"}`);

  if (input.experience === "buddy") {
    structured.nextActions = recommendBuddyActions(input);
  }

  const composed = composePrompt(input, policyCtx, ctx);
  pushTrace(trace, "compose", "prompt assembled with governed context bundle");

  const answerMarkdown = await generateAnswer(input, composed, ctx, structured);
  pushTrace(trace, "generate", process.env.OPENAI_API_KEY ? "provider=openai" : "provider=simulator");

  const badges: Badge[] = [];
  if (policyCtx.useSafeOnboardingTier) {
    badges.push({
      id: "onboarding",
      label: "Using approved onboarding knowledge",
      variant: "success",
    });
  }
  if (input.role === "intern") {
    badges.push({ id: "role", label: "Response filtered by role (intern)", variant: "info" });
  }
  const maskedFields: string[] = [];
  if (input.caseId) {
    const rec = cases.cases.find((c) => c.id === input.caseId);
    if (rec) {
      maskedFields.push(...maskCaseForRole(rec, input.role).maskedFields);
    }
  }
  if (maskedFields.length) {
    badges.push({
      id: "mask",
      label: "Sensitive fields masked / restricted",
      variant: "warning",
    });
  }
  badges.push({ id: "sandbox", label: "Sandbox-first data access (demo)", variant: "info" });

  const restrictions = [...policyCtx.restrictions];
  if (input.role === "intern" && input.mode !== "cross_project") {
    restrictions.push("Case snapshot corpus excluded from intern retrieval; use masked record view only.");
  }

  return {
    answerMarkdown,
    structured,
    badges,
    sources,
    trace,
    restrictions,
    maskedFields,
  };
}
