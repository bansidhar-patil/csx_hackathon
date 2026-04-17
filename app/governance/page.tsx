import governance from "@/data/governance.json";
import { Card, CardTitle } from "@/components/ui/card";

export default function GovernancePage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Governance & safety</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Visible controls matching the security model: allowlists, masking patterns, corpus tiers,
          and audit samples.
        </p>
      </div>
      <Card>
        <CardTitle>Environment</CardTitle>
        <p className="mt-2 text-sm">
          {governance.environment} · sandboxFirst:{" "}
          <span className="font-medium">{String(governance.sandboxFirst)}</span>
        </p>
      </Card>
      <Card>
        <CardTitle>Intern field allowlist (Case context)</CardTitle>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Only these fields surface verbatim to interns; others are restricted placeholders.
        </p>
        <ul className="mt-2 flex flex-wrap gap-2 text-xs">
          {governance.internFieldAllowlist.map((f) => (
            <li
              key={f}
              className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-emerald-900 dark:bg-emerald-950 dark:text-emerald-100"
            >
              {f}
            </li>
          ))}
        </ul>
      </Card>
      <Card>
        <CardTitle>PII masking patterns</CardTitle>
        <ul className="mt-2 space-y-2 text-sm">
          {governance.maskedPatterns.map((p) => (
            <li key={p.name} className="rounded-lg border border-zinc-200 p-2 dark:border-zinc-800">
              <span className="font-medium">{p.name}</span> → <code>{p.replacement}</code>
            </li>
          ))}
        </ul>
      </Card>
      <Card>
        <CardTitle>Audit samples (mock)</CardTitle>
        <ul className="mt-2 space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
          {governance.auditSamples.map((a) => (
            <li key={a.id} className="rounded-lg border border-zinc-200 p-2 dark:border-zinc-800">
              <span className="font-medium text-zinc-800 dark:text-zinc-200">{a.time}</span> —{" "}
              {a.actor}: {a.result}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
