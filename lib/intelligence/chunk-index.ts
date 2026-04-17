import type { SourceType } from "@/types/fabric";
import cases from "@/data/cases.json";
import sops from "@/data/sops.json";
import brd from "@/data/brd-summaries.json";
import kt from "@/data/kt-notes.json";
import meetings from "@/data/meetings.json";
import decisions from "@/data/decision-logs.json";
import patterns from "@/data/cross-project-patterns.json";
import assets from "@/data/reusable-assets.json";
import metadata from "@/data/salesforce-metadata.json";
import signals from "@/data/project-signals.json";

export interface KnowledgeChunk {
  id: string;
  title: string;
  text: string;
  sourceType: SourceType;
  projectId?: string;
  tags: string[];
}

let cache: KnowledgeChunk[] | null = null;

function tokenize(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 2);
}

export function buildChunkIndex(): KnowledgeChunk[] {
  if (cache) return cache;
  const chunks: KnowledgeChunk[] = [];

  for (const doc of sops.documents) {
    chunks.push({
      id: doc.id,
      title: doc.title,
      text: `${doc.title}\n${doc.body}`,
      sourceType: "sop",
      tags: doc.tags,
    });
  }
  for (const s of brd.summaries) {
    chunks.push({
      id: s.id,
      title: s.title,
      text: `${s.title}\n${s.body}`,
      sourceType: "brd",
      projectId: s.projectId,
      tags: ["brd"],
    });
  }
  for (const n of kt.notes) {
    chunks.push({
      id: n.id,
      title: n.title,
      text: `${n.title}\n${n.body}`,
      sourceType: "kt",
      projectId: n.projectId,
      tags: ["kt"],
    });
  }
  for (const m of meetings.meetings) {
    chunks.push({
      id: m.id,
      title: m.title,
      text: `${m.title}\n${m.transcript}\nDecisions: ${m.decisions.join("; ")}`,
      sourceType: "meeting",
      projectId: m.projectId,
      tags: ["meeting"],
    });
  }
  for (const d of decisions.decisions) {
    chunks.push({
      id: d.id,
      title: d.summary,
      text: `${d.summary}\nImpact: ${d.impact}`,
      sourceType: "decision_log",
      projectId: d.projectId,
      tags: ["decision"],
    });
  }
  for (const p of patterns.patterns) {
    chunks.push({
      id: p.id,
      title: p.name,
      text: `${p.name}\nProblem: ${p.problem}\nResolution: ${p.resolution}\nLesson: ${p.abstractLesson}\nSummary: ${p.customerAgnosticSummary}`,
      sourceType: "pattern",
      tags: ["pattern", ...p.relatedProjects],
    });
  }
  for (const a of assets.assets) {
    chunks.push({
      id: a.id,
      title: a.name,
      text: `${a.name} (${a.type}): ${a.description}. Used in: ${a.projectsUsed.join(", ")}`,
      sourceType: "reusable_asset",
      tags: ["asset", a.type],
    });
  }
  chunks.push({
    id: "safe-ex-integration-stall",
    title: "Approved training pattern — integration stall (no customer data)",
    text: "Safe example: a batch sync can stall when an upstream API rate-limits requests. Triage: confirm environment, document correlation identifiers using placeholders, retry once, then escalate if SLA is threatened. Never paste secrets or real contact information into chat.",
    sourceType: "sanitized_knowledge",
    projectId: "proj-csx-nova",
    tags: ["safe-example", "integration"],
  });

  for (const obj of metadata.objects) {
    for (const f of obj.fields) {
      chunks.push({
        id: `meta-${obj.apiName}-${f.apiName}`,
        title: `${obj.label}: ${f.label}`,
        text: `Object ${obj.label} (${obj.apiName}). Field ${f.label} (${f.apiName}): ${f.helpText}. Type ${f.type}. Sensitive=${f.sensitive}.`,
        sourceType: "metadata",
        tags: ["metadata", obj.apiName, f.apiName],
      });
    }
    chunks.push({
      id: `meta-obj-${obj.apiName}`,
      title: obj.label,
      text: `${obj.description}`,
      sourceType: "metadata",
      tags: ["metadata", obj.apiName],
    });
  }

  for (const c of cases.cases) {
    chunks.push({
      id: `case-${c.id}`,
      title: `Case ${c.caseNumber}: ${c.subject}`,
      text: `Case ${c.caseNumber}. Subject: ${c.subject}. Status ${c.status}. Priority ${c.priority}. Account ${c.accountName}. Description: ${c.description}`,
      sourceType: "case_snapshot",
      projectId: c.projectId,
      tags: ["case", "pii"],
    });
  }

  const sigText = JSON.stringify(signals);
  chunks.push({
    id: "project-signals-bundle",
    title: "Project delivery signals",
    text: sigText,
    sourceType: "project_signal",
    projectId: signals.projectId,
    tags: ["signals", "risk"],
  });

  cache = chunks;
  return chunks;
}

export function scoreChunks(query: string, chunks: KnowledgeChunk[]): { chunk: KnowledgeChunk; score: number }[] {
  const qTokens = new Set(tokenize(query));
  if (qTokens.size === 0) return chunks.map((c) => ({ chunk: c, score: 0.01 }));

  return chunks.map((chunk) => {
    const t = new Set(tokenize(chunk.text + " " + chunk.title));
    let inter = 0;
    for (const tok of qTokens) {
      if (t.has(tok)) inter++;
    }
    const union = qTokens.size + t.size - inter;
    const jaccard = union > 0 ? inter / union : 0;
    return { chunk, score: jaccard };
  });
}
