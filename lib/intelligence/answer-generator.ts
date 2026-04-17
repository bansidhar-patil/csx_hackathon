import type { FabricMode, FabricQueryInput } from "@/types/fabric";
import type { ComposedPrompt } from "./prompt-composer";
import type { BuiltContext } from "./context-builder";
import type { FabricStructured } from "@/types/fabric";

function section(title: string, body: string): string {
  return `### ${title}\n\n${body}\n`;
}

export async function generateAnswer(
  input: FabricQueryInput,
  prompt: ComposedPrompt,
  ctx: BuiltContext,
  structured: FabricStructured,
): Promise<string> {
  const key = process.env.OPENAI_API_KEY;
  if (key) {
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${key}`,
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-4o-mini",
          temperature: 0.2,
          messages: [
            { role: "system", content: prompt.system },
            { role: "user", content: prompt.user },
          ],
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          choices?: { message?: { content?: string } }[];
        };
        const text = data.choices?.[0]?.message?.content?.trim();
        if (text) return text;
      }
    } catch {
      /* fall through to simulator */
    }
  }
  return simulateAnswer(input, ctx, structured);
}

function simulateAnswer(
  input: FabricQueryInput,
  ctx: BuiltContext,
  structured: FabricStructured,
): string {
  const mode: FabricMode = input.mode;
  const role = input.role;

  if (mode === "zero_onboarding" && structured.onboarding) {
    const o = structured.onboarding;
    return [
      section("Project snapshot", o.summary),
      section("Role-specific tasks", o.roleTasks.map((t) => `- ${t}`).join("\n")),
      section("Learning path", o.learningPath.map((t, i) => `${i + 1}. ${t}`).join("\n")),
      section(
        "Key terms",
        o.keyTerms.map((k) => `- **${k.term}**: ${k.definition}`).join("\n"),
      ),
      section("First-week checklist", o.firstWeekChecklist.map((t) => `- [ ] ${t}`).join("\n")),
      section("Escalation guidance", o.escalation.map((t) => `- ${t}`).join("\n")),
      section("SOP references", o.sopRefs.map((t) => `- ${t}`).join("\n")),
    ].join("\n");
  }

  if (mode === "explain_page") {
    return [
      section(
        "Page purpose",
        "This **Case** record tracks customer-impacting work for CSX delivery. Use it to communicate status, evidence, and escalation history in a governed way.",
      ),
      section(
        "Important fields",
        "Focus on **Subject**, **Status**, **Priority**, and **Description** for day-to-day triage. Integration context is captured in **Integration_System__c**.",
      ),
      section(
        "What to watch",
        role === "intern"
          ? "Sensitive identifiers may be **masked**; never request or paste production secrets. If Account or Contact data is restricted, route changes to your Team Lead."
          : "Watch for SLA risk on High/Critical priorities and ensure correlation identifiers are captured before vendor engagement.",
      ),
      section(
        "Grounding",
        "Answer synthesized from **Salesforce metadata** and **approved SOP excerpts** in CONTEXT.",
      ),
      section(
        "Next steps",
        structured.nextActions?.map((t) => `- ${t}`).join("\n") ||
          "- Follow SOP-CS-014 first response checklist.",
      ),
    ].join("\n");
  }

  if (mode === "risk_review") {
    const risks =
      structured.risks
        ?.map((r) => `- **${r.severity.toUpperCase()}** — ${r.title}: ${r.rationale}`)
        .join("\n") || "- No risks in bundle (mock).";
    return [
      section("Delivery snapshot", "Signals pulled from **project-signals** with heuristic scoring (demo)."),
      section("Current risks", risks),
      section(
        "Dependencies & duplication",
        structured.nextActions?.slice(1, 4).join("\n\n") || "",
      ),
      section(
        "Reuse recommendations",
        structured.patterns
          ?.slice(0, 3)
          .map((p) => `- ${p.name}: ${p.reuseHint}`)
          .join("\n") || "",
      ),
    ].join("\n");
  }

  if (mode === "cross_project") {
    const lines =
      structured.patterns
        ?.map(
          (p) =>
            `- **${p.name}** (confidence ${Math.round(p.similarity * 100)}%) — ${p.approach}\n  - *Why suggested:* ${p.reuseHint}`,
        )
        .join("\n") || "- No patterns retrieved.";
    return [
      section(
        "Organizational recall",
        "Cross-project memory is **governed**: interns see abstracted guidance; senior roles see named patterns.",
      ),
      section("Similar CSX patterns", lines),
      section(
        "Rationale",
        "Ranking uses lexical retrieval over pattern library + decision logs + reusable assets (RAG simulation).",
      ),
    ].join("\n");
  }

  if (mode === "knowledge_capture") {
    return [
      section(
        "Captured knowledge (simulated)",
        "Your notes were chunked and tagged for **Buddy** (safe onboarding) and **Copilot** (delivery memory). In production this would run through PII scanners and approval workflow.",
      ),
      section("Suggested artifacts", "- Meeting summary bullets\n- Decision record draft\n- KT snippet for new team members"),
    ].join("\n");
  }

  const q = (input.message || "").toLowerCase();
  if (q.includes("escalat")) {
    return [
      section(
        "Before you escalate",
        [
          "1. Document **at least one** troubleshooting step with evidence.",
          "2. Validate **Priority** against business impact.",
          "3. Capture **correlation / ID** using placeholders if sharing in chat.",
          "4. If SLA is threatened within **4 hours**, notify **Team Lead**.",
          "5. Route schema disputes to **Data steward** rather than editing restricted fields.",
        ].join("\n"),
      ),
      section("SOP grounding", "Based on **SOP-CS-009** excerpts in CONTEXT."),
      role === "intern"
        ? section(
            "Data handling",
            "Contact channels and account names remain **masked** in intern tier responses.",
          )
        : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  if (q.includes("safe example")) {
    return section(
      "Safe example",
      "A training-safe pattern: stalled batch sync often correlates with **rate limiting**. Confirm environment, log a **placeholder** correlation id, apply runbook retry once, then escalate if the customer SLA is at risk. No real customer data is shown here by policy.",
    );
  }

  return [
    section(
      "Guided answer",
      "Here is a grounded response from the **shared intelligence fabric** using approved CONTEXT. If something looks missing, it may be **restricted by role**.",
    ),
    section(
      "Key points",
      ctx.retrievedText
        ? "See CONTEXT excerpts above in the trace panel for exact source snippets."
        : "No high-confidence chunks matched; stay within SOP-CS-014 safe defaults.",
    ),
    section(
      "Recommended actions",
      structured.nextActions?.map((t) => `- ${t}`).join("\n") || "- Continue guided workflow from Buddy checklist.",
    ),
  ].join("\n");
}
