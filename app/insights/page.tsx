"use client";

import { Card, CardTitle } from "@/components/ui/card";
import { FabricChatPanel } from "@/components/fabric/FabricChatPanel";
import { useRoleContext } from "@/contexts/role-context";
import patterns from "@/data/cross-project-patterns.json";

export default function InsightsPage() {
  const { role, experience, activeProjectId } = useRoleContext();

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          Cross-project learning
        </h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Organizational memory with governed recall—abstracted for interns, full pattern fidelity
          for senior roles.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
        <Card>
          <CardTitle>Pattern library snapshot</CardTitle>
          <ul className="mt-3 space-y-3 text-sm">
            {patterns.patterns.map((p) => (
              <li
                key={p.id}
                className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800"
              >
                <p className="font-medium">{p.name}</p>
                <p className="text-xs text-zinc-500">
                  Confidence {Math.round(p.confidence * 100)}% · Related:{" "}
                  {p.relatedProjects.join(", ")}
                </p>
                <p className="mt-1 text-zinc-700 dark:text-zinc-300">{p.problem}</p>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="h-[calc(100vh-10rem)] overflow-y-auto lg:sticky lg:top-24 lg:self-start">
          <FabricChatPanel
            title="Cross-project Copilot"
            subtitle="Have we solved this before?"
            defaultExperience={experience === "buddy" ? "copilot" : experience}
            role={role}
            projectId={activeProjectId}
            suggestedModes={[
              {
                label: "Have we solved this before?",
                mode: "cross_project",
                message: "Have we solved this before?",
              },
              {
                label: "Similar patterns",
                mode: "cross_project",
                message: "Show similar project patterns",
              },
            ]}
          />
        </Card>
      </div>
    </div>
  );
}
