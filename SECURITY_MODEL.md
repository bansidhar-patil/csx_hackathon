# Security model (MVP + production path)

## Principles

1. **Sandbox-first** — demo assumes CSX Sandbox; production would enforce org routing, secrets vaults, and environment separation.
2. **Least privilege by role** — interns see **onboarding tier** corpora; seniors may see **delivery signals** and **case snapshots**.
3. **No silent privilege gain** — UI badges + `restrictions[]` explain filtering and masking.
4. **Traceability** — every answer includes a **reasoning trace** (retrieve → policy → mask → compose → generate).

## Allowlisting

- **Field allowlist** for interns on Case-like records (`governance.json`). Fields outside the list render as **`[RESTRICTED — intern tier]`** in the UI path.
- **Corpus allowlist** per role (`roleCorpus`): controls which `sourceType` values retrieval may return.

## Masking / redaction

- Regex-based patterns for **email**, **phone**, and heuristic **order id** tokens.
- Applied to **free text** and case values where interns can still see a field (e.g., Description) but must not leak PII substrings.

## RBAC

Roles: `intern`, `team_lead`, `architect`, `manager`.

- **Intern:** no `case_snapshot` retrieval chunks; patterns in cross-project mode are **abstracted**; no `project_signal` analytics in responses.
- **Senior roles:** may retrieve case snapshots and signal bundles; still subject to audit logging in a real deployment.

## Sandbox-first approach

- Demo data is **mock JSON**, not connected to production Salesforce.
- API defaults to **simulated LLM** to avoid accidental data exfil via third parties; optional OpenAI uses **post-policy** context only.

## Separation of safe vs privileged context

- **Buddy path:** `experience=buddy` → stricter disclaimers, onboarding corpus emphasis, Buddy **action recommender** checklists.
- **Copilot path:** `experience=copilot` → adds insight synthesis from `project-signals` for eligible roles.

## Auditability

- `trace[]` steps on each response (demo).
- `auditSamples` in `governance.json` illustrates expected production audit log entries.

## Future hardening

- Field-level encryption, token vaults, Salesforce **Shield** alignment, human approvals for promoted documents, automated PII classifiers, and continuous evaluation for prompt injection / retrieval poisoning.
