import type { RolePolicy } from "./role-resolver";
import { buildChunkIndex, scoreChunks, type KnowledgeChunk } from "./chunk-index";
import type { SourceRef, SourceType } from "@/types/fabric";
import { corpusAllowed } from "./policy-engine";

export interface RetrievalOptions {
  query: string;
  policy: RolePolicy;
  projectId?: string;
  preferPatterns?: boolean;
  topK?: number;
}

function toSourceRef(chunk: KnowledgeChunk, score: number): SourceRef {
  const excerpt = chunk.text.slice(0, 220) + (chunk.text.length > 220 ? "…" : "");
  return {
    id: chunk.id,
    title: chunk.title,
    sourceType: chunk.sourceType as SourceType,
    excerpt,
    projectId: chunk.projectId,
    confidence: Math.min(0.99, 0.35 + score),
  };
}

export function retrieve(
  opts: RetrievalOptions,
): { chunks: KnowledgeChunk[]; sources: SourceRef[] } {
  const topK = opts.topK ?? 6;
  const all = buildChunkIndex();
  const filtered = all.filter((c) => {
    if (!corpusAllowed(opts.policy, c.sourceType as SourceType)) return false;
    if (c.tags.includes("pii") && !opts.policy.canSeeCustomerIdentifiers) return false;
    if (opts.projectId && c.projectId && c.sourceType !== "pattern" && c.sourceType !== "reusable_asset") {
      if (c.projectId !== opts.projectId && c.sourceType !== "metadata" && c.sourceType !== "sop") {
        if (!opts.preferPatterns) return false;
      }
    }
    return true;
  });

  const ranked = scoreChunks(opts.query, filtered)
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);

  let picked = ranked.slice(0, topK).map((r) => r.chunk);
  const sources = ranked.slice(0, topK).map((r) => toSourceRef(r.chunk, r.score));

  if (picked.length === 0) {
    const fallback = filtered.slice(0, topK);
    picked = fallback;
    return {
      chunks: picked,
      sources: fallback.map((c) => toSourceRef(c, 0.05)),
    };
  }

  return { chunks: picked, sources };
}
