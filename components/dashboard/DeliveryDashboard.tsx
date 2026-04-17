"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import signals from "@/data/project-signals.json";
import projects from "@/data/projects.json";
import { Card, CardTitle } from "@/components/ui/card";
import { FabricChatPanel } from "@/components/fabric/FabricChatPanel";
import { useRoleContext } from "@/contexts/role-context";
import { AlertTriangle, Copy, GitBranch, Package } from "lucide-react";

export function DeliveryDashboard() {
  const { role, experience, activeProjectId } = useRoleContext();
  const proj = projects.projects.find((p) => p.id === activeProjectId);
  const delayData = signals.delays.map((d) => ({
    name: d.workstream,
    slip: d.daysSlip,
  }));

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_400px]">
      <div className="space-y-4">
        <div className="grid gap-3 md:grid-cols-3">
          <Card>
            <CardTitle>Onboarding time</CardTitle>
            <p className="mt-2 text-2xl font-semibold text-emerald-800 dark:text-emerald-300">
              −65%
            </p>
            <p className="text-xs text-zinc-500">Target: 60–70% reduction vs manual KT</p>
          </Card>
          <Card>
            <CardTitle>Repeat questions</CardTitle>
            <p className="mt-2 text-2xl font-semibold text-sky-800 dark:text-sky-300">−58%</p>
            <p className="text-xs text-zinc-500">Deflected by Buddy + governed retrieval</p>
          </Card>
          <Card>
            <CardTitle>Duplicate work</CardTitle>
            <p className="mt-2 text-2xl font-semibold text-amber-900 dark:text-amber-200">−42%</p>
            <p className="text-xs text-zinc-500">Pattern surfacing + single steward RACI</p>
          </Card>
        </div>

        <Card>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase text-zinc-500">Project</p>
              <CardTitle>{proj?.name}</CardTitle>
              <p className="text-sm text-zinc-500">
                Phase: {proj?.phase} · Health: {proj?.health?.toUpperCase()}
              </p>
            </div>
            <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs dark:bg-zinc-900">
              Delivery efficiency +32% (demo target)
            </span>
          </div>
          <div className="mt-4 w-full min-w-0">
            <ResponsiveContainer width="100%" height={224} minWidth={0}>
              <BarChart data={delayData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="slip" fill="#047857" name="Days slip" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-xs text-zinc-500">
            Critical path: {signals.deliverySnapshot.criticalPath}
          </p>
        </Card>

        <div className="grid gap-3 md:grid-cols-2">
          <Card>
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              <CardTitle>Risks (signals)</CardTitle>
            </div>
            <ul className="mt-2 space-y-2 text-sm">
              {signals.risks.map((r) => (
                <li key={r.id} className="rounded-lg border border-zinc-200 p-2 dark:border-zinc-800">
                  <span className="font-medium">{r.title}</span>
                  <p className="text-xs text-zinc-500">{r.rationale}</p>
                </li>
              ))}
            </ul>
          </Card>
          <Card>
            <div className="flex items-center gap-2">
              <Copy className="h-4 w-4 text-zinc-600" />
              <CardTitle>Duplication detection</CardTitle>
            </div>
            <ul className="mt-2 space-y-2 text-sm">
              {signals.duplications.map((d) => (
                <li key={d.id} className="rounded-lg border border-zinc-200 p-2 dark:border-zinc-800">
                  <span className="font-medium">{d.title}</span>
                  <p className="text-xs text-zinc-500">{d.recommendation}</p>
                </li>
              ))}
            </ul>
          </Card>
          <Card>
            <div className="flex items-center gap-2">
              <GitBranch className="h-4 w-4 text-sky-600" />
              <CardTitle>Dependencies</CardTitle>
            </div>
            <ul className="mt-2 space-y-2 text-sm">
              {signals.dependencies.map((d) => (
                <li key={d.id} className="flex justify-between gap-2">
                  <span>{d.name}</span>
                  <span className="text-xs text-zinc-500">
                    {d.status} · {d.eta}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
          <Card>
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-emerald-600" />
              <CardTitle>Reuse candidates</CardTitle>
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-zinc-700 dark:text-zinc-300">
              {signals.failurePatterns.map((f) => (
                <li key={f.id}>{f.mitigation}</li>
              ))}
            </ul>
          </Card>
        </div>
      </div>

      <div className="xl:sticky xl:top-24 xl:self-start">
        <Card className="h-[calc(100vh-8rem)] overflow-y-auto">
          <FabricChatPanel
            title="Project Intelligence Copilot"
            subtitle="Same fabric · privileged signals · risk + reuse synthesis"
            defaultExperience={experience === "buddy" ? "copilot" : experience}
            role={role}
            projectId={activeProjectId}
            suggestedModes={[
              { label: "Current risks?", mode: "risk_review", message: "What are current risks?" },
              {
                label: "Dependencies at risk?",
                mode: "risk_review",
                message: "Where are dependencies at risk?",
              },
              {
                label: "Duplicated work?",
                mode: "risk_review",
                message: "What work looks duplicated?",
              },
            ]}
          />
        </Card>
      </div>
    </div>
  );
}
