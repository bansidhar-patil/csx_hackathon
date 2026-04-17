import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { ArrowRight, Shield, Sparkles, Train } from "lucide-react";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <section className="relative overflow-hidden rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50 via-white to-zinc-50 p-8 dark:border-emerald-900/50 dark:from-emerald-950/40 dark:via-zinc-950 dark:to-zinc-950">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-emerald-900 shadow-sm dark:bg-zinc-900/80 dark:text-emerald-100">
              <Train className="h-3.5 w-3.5" />
              CSX AI Delivery Fabric
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 md:text-4xl">
              One brain. Two experiences. Enterprise-grade safety.
            </h1>
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              We built a secure, AI-native delivery fabric for CSX that powers both intelligent
              project insights and a safe onboarding copilot—helping teams move faster without
              exposing sensitive data.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/case/case-demo-001">
                <Button className="gap-2">
                  Scene 1 — Intern / Buddy <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="secondary" className="gap-2">
                  Scene 2 — Team Copilot <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/insights">
                <Button variant="ghost" className="gap-2">
                  Scene 3 — Cross-project <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
          <Card className="w-full max-w-sm border-emerald-100 bg-white/90 dark:border-emerald-900/40 dark:bg-zinc-950/80">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-emerald-700" />
              <CardTitle>Governance-first</CardTitle>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li>Field allowlisting & PII masking</li>
              <li>Role-based corpus tiers</li>
              <li>Traceable reasoning path</li>
              <li>Sandbox-first posture (demo)</li>
            </ul>
          </Card>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-emerald-600" />
            <CardTitle>Impact targets</CardTitle>
          </div>
          <ul className="mt-2 space-y-1 text-sm text-zinc-700 dark:text-zinc-300">
            <li>Onboarding −60–70%</li>
            <li>Repetitive queries −50–70%</li>
            <li>Duplicate work −40%</li>
            <li>Knowledge loss ≈ 0 (captured memory)</li>
            <li>Delivery efficiency +30%</li>
          </ul>
        </Card>
        <Card>
          <CardTitle>Micro experience</CardTitle>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            <strong>Salesforce Buddy</strong> guides interns with metadata, SOPs, and safe examples—
            never raw customer payloads.
          </p>
        </Card>
        <Card>
          <CardTitle>Macro experience</CardTitle>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            <strong>Project Intelligence Copilot</strong> surfaces risks, dependencies, duplication,
            and reuse for leads and architects.
          </p>
        </Card>
      </section>
    </div>
  );
}
