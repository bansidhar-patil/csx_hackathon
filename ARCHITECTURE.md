# Architecture — CSX AI Delivery Fabric

## Unified system design

The product is intentionally **not** two separate chatbots. Every user action flows through **`executeFabricQuery`** in [`lib/intelligence/fabric.ts`](lib/intelligence/fabric.ts), which orchestrates retrieval, policy, masking, prompt composition, and answer generation. The **UI** only selects `experience` (`buddy` | `copilot`), `role`, and `mode`.

```mermaid
flowchart LR
  UI[Nextjs_UI] --> API[POST_/api/fabric]
  API --> Fabric[executeFabricQuery]
  Fabric --> Policy[policy_engine]
  Fabric --> Retrieve[retrieval_service]
  Fabric --> Mask[masking]
  Fabric --> Compose[prompt_composer]
  Fabric --> Gen[answer_generator]
  Fabric --> Trace[reasoning_trace]
  Retrieve --> Data[(mock_JSON_chunks)]
```

## Shared intelligence fabric

Modules under [`lib/intelligence/`](lib/intelligence/):

| Module | Role |
| ------ | ---- |
| `fabric.ts` | End-to-end orchestration |
| `role-resolver.ts` | Role → allowed corpora, pattern depth |
| `policy-engine.ts` | Buddy vs Copilot restrictions, disclaimers |
| `chunk-index.ts` | Build retrieval chunks from JSON corpora |
| `retrieval-service.ts` | Lexical scoring (Jaccard on tokens) + top-K |
| `source-selector.ts` | Mode-aware query expansion |
| `context-builder.ts` | Merge page context + retrieved chunks |
| `masking.ts` | Allowlist + regex redaction for intern tier |
| `prompt-composer.ts` | Structured system/user prompt |
| `insight-analyzer.ts` | Heuristic risks / reuse from `project-signals.json` |
| `action-recommender.ts` | Buddy checklists / next steps |
| `answer-generator.ts` | Simulator + optional OpenAI HTTP |
| `trace.ts` | Auditable steps |

## Dual experience model

- **Buddy** sets `experience: "buddy"` and prioritizes **metadata, SOPs, KT, sanitized knowledge**. Interns **never** ingest `case_snapshot` chunks (customer-bearing narratives) via retrieval; Case UI uses **field allowlisting** and masking.
- **Copilot** sets `experience: "copilot"` and may include **project signals, patterns, assets, meetings, BRDs** per role.

Outputs differ because **policy + corpus + masking** differ—not because logic is duplicated.

## Retrieval approach (RAG simulation)

- Chunks are built deterministically from JSON sources with `sourceType` tags.
- Scoring is **explainable** (token overlap / Jaccard), suitable for hackathon demos and easy to swap for embeddings later via `chunk-index` / `retrieval-service` interfaces.

## Role-based access

[`data/governance.json`](data/governance.json) defines:

- **Corpus allowlists** per role.
- **Intern field allowlist** for Case records.
- **PII masking patterns** (emails, phones, order id heuristic).

The API returns **badges** and **restrictions[]** so the UI can show “filtered by role”, “masked fields”, etc.

## Future production roadmap

1. **Connectors:** Salesforce Metadata API, Knowledge, actual Case queries via named credentials; MuleSoft / ServiceNow ticket ingestion.
2. **Vector store:** Pinecone / pgvector behind `retrieval-service`.
3. **Policy engine:** OPA / Cedar or enterprise IAM integration; row-level security from Salesforce sharing.
4. **Audit:** Immutable log store (SIEM), per-answer signing, human approval for promoted knowledge.
5. **Eval harness:** golden questions per role; automated red-team for PII leakage.

## Pitch alignment

> We built a secure, AI-native delivery fabric for CSX that powers both intelligent project insights and a safe onboarding copilot—helping teams move faster without exposing sensitive data.

This maps to: **one orchestrator**, **two experiences**, **shared trace + governance UX**.
