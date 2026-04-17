import signals from "@/data/project-signals.json";
import patterns from "@/data/cross-project-patterns.json";
import assets from "@/data/reusable-assets.json";
import type { FabricStructured, PatternItem, RiskItem } from "@/types/fabric";
import type { RolePolicy } from "./role-resolver";

export function analyzeProjectSignals(policy: RolePolicy): FabricStructured {
  if (!policy.canSeeProjectSignals) {
    return {};
  }

  const risks: RiskItem[] = signals.risks.map((r) => ({
    id: r.id,
    title: r.title,
    severity: r.severity as RiskItem["severity"],
    rationale: r.rationale,
    workstream: r.workstream,
  }));

  const delayPrediction =
    signals.delays.length > 0
      ? `Predicted slip: ${signals.delays.map((d) => `${d.workstream} +${d.daysSlip}d`).join("; ")} — ${signals.deliverySnapshot.criticalPath}`
      : "No major delay signals in mock dataset.";

  const dup = signals.duplications.map(
    (d) => `${d.title}: ${d.recommendation}`,
  );

  const depsAtRisk = signals.dependencies
    .filter((d) => d.status !== "ok")
    .map((d) => `${d.name} (${d.status}, ETA ${d.eta})`);

  const reuse = assets.assets.slice(0, 3).map((a) => `${a.name} — ${a.description}`);

  const patternsRich: PatternItem[] = patterns.patterns.map((p) => ({
    id: p.id,
    name: p.name,
    similarity: p.confidence,
    approach: p.resolution,
    reuseHint: `Apply lessons from ${p.relatedProjects.join(", ")}`,
    abstractedForIntern: false,
  }));

  return {
    risks,
    patterns: patternsRich,
    nextActions: [
      delayPrediction,
      `Dependencies at risk: ${depsAtRisk.join("; ") || "none flagged"}`,
      `Duplication watchlist: ${dup.join(" | ") || "none"}`,
      `Reuse opportunities: ${reuse.join(" | ")}`,
    ],
  };
}

export function abstractPatternsForIntern(): PatternItem[] {
  return patterns.patterns.map((p) => ({
    id: p.id,
    name: "Historical CSX pattern (abstracted)",
    similarity: p.confidence,
    approach: p.customerAgnosticSummary,
    reuseHint: p.abstractLesson,
    abstractedForIntern: true,
  }));
}
