# CSX AI Delivery Fabric with Salesforce Buddy

We built a secure, AI-native delivery fabric for CSX that powers both intelligent project insights and a safe onboarding copilot—helping teams move faster without exposing sensitive data.

## What this is

A **hackathon-ready Next.js MVP** that presents **one unified intelligence layer** (`executeFabricQuery`) powering:

- **Salesforce Buddy** — intern-safe, metadata + SOP-grounded guidance on a Salesforce-style Case screen.
- **Project Intelligence Copilot** — delivery signals, risks, duplication, and reuse for team leads, architects, and managers.

Governance is **visible**: masking badges, role-filter notices, corpus tiers, and a stepwise **reasoning trace** on every response.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

- **Health check:** `GET /api/health`
- **Fabric (brain):** `POST /api/fabric` with JSON body (see [ARCHITECTURE.md](./ARCHITECTURE.md))

### Optional: live LLM

By default answers use a **deterministic simulator** (reliable for demos). To call OpenAI:

```bash
set OPENAI_API_KEY=sk-...
set OPENAI_MODEL=gpt-4o-mini
```

If the call fails or the key is absent, the app **falls back** to the simulator through the same pipeline (policy → retrieval → masking → prompt → answer).

## 3-minute orientation

1. **Home** — impact metrics, governance story, deep links to the three demo scenes.
2. **Case (Buddy)** — sandbox Case UI + side panel. Try **Explain this page** and “What should I do before escalating?”.
3. **Project Copilot** — dashboard + chat. Ask **What are current risks?**
4. **Cross-project** — pattern library + “Have we solved this before?”
5. **Knowledge capture** — paste notes; see simulated capture output feeding the fabric.
6. **Governance** — allowlists, masking rules, audit samples.

Use the header **role switcher** (Intern / Team lead / Architect / Manager) and **Buddy / Copilot** toggles to show **the same brain, different outputs**.

## Project layout

- `lib/intelligence/` — modular fabric: policy, retrieval (RAG simulation), masking, prompt compose, insights, traces.
- `data/*.json` — realistic mock corpora (cases, metadata, SOPs, signals, patterns, governance).
- `app/` — routes + `app/api/fabric` unified API.
- Docs: [ARCHITECTURE.md](./ARCHITECTURE.md), [DEMO_SCRIPT.md](./DEMO_SCRIPT.md), [SAMPLE_DATA.md](./SAMPLE_DATA.md), [JUDGING_PITCH.md](./JUDGING_PITCH.md), [SECURITY_MODEL.md](./SECURITY_MODEL.md).

## Scripts

| Command        | Description        |
| -------------- | ------------------ |
| `npm run dev`  | Development server |
| `npm run build`| Production build   |
| `npm run start`| Production server  |
| `npm run lint` | ESLint             |

## License

Demo / hackathon submission — adjust as needed for your organization.
