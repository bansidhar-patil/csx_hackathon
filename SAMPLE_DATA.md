# Sample data catalog

All files live in [`data/`](data/). They are **sanitized fictitious** CSX-style records for hackathon demonstration.

| File | Purpose |
| ---- | ------- |
| `users-roles.json` | Demo actors and coarse permission labels. |
| `salesforce-metadata.json` | Case object field help text + `sensitive` / `internVisible` flags. |
| `cases.json` | Three Case records with realistic PII-like strings for masking demos. |
| `projects.json` | Nova & Polaris program stubs. |
| `sops.json` | Escalation, triage, and safe field update SOPs (chunk bodies). |
| `brd-summaries.json` | BRD narrative for Nova O2C scope. |
| `kt-notes.json` | Week-1 KT and glossary chunks. |
| `meetings.json` | Short transcripts + explicit decision bullets. |
| `decision-logs.json` | ADR-style decision summaries. |
| `reusable-assets.json` | Integration templates and runbooks reused across projects. |
| `project-signals.json` | **Risks, dependencies, duplications, delays** for Copilot / dashboard. |
| `cross-project-patterns.json` | Historical patterns with `abstractLesson` for intern-safe recall. |
| `governance.json` | Allowlists, regex masking rules, corpus tiers, audit samples. |

## Demo scene coverage

- **Scene 1:** `cases.json` + `salesforce-metadata.json` + `sops.json` + `governance.json`.
- **Scene 2:** `project-signals.json` + `reusable-assets.json` + `projects.json`.
- **Scene 3:** `cross-project-patterns.json` (+ optional `decision-logs.json` via retrieval).

## Extending

Add JSON, restart dev server if needed, and chunks will index automatically via `chunk-index.ts`. For production, replace loaders with connector ingestion jobs writing the same **chunk schema**.
