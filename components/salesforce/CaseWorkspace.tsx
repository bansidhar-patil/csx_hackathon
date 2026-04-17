"use client";

import type { CaseRecord } from "@/types/records";
import { Card, CardTitle } from "@/components/ui/card";
import { FabricChatPanel } from "@/components/fabric/FabricChatPanel";
import { useRoleContext } from "@/contexts/role-context";
import { maskCaseForRole } from "@/lib/intelligence/masking";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function CaseWorkspace({ record }: { record: CaseRecord }) {
  const { role, activeProjectId } = useRoleContext();
  const [focusField, setFocusField] = useState<string | undefined>();
  const masked = maskCaseForRole(record, role).masked;

  const display = { ...record, ...masked } as Record<string, string>;

  const fields: { key: keyof CaseRecord; label: string }[] = [
    { key: "caseNumber", label: "Case Number" },
    { key: "subject", label: "Subject" },
    { key: "status", label: "Status" },
    { key: "priority", label: "Priority" },
    { key: "accountName", label: "Account" },
    { key: "contactEmail", label: "Contact Email" },
    { key: "contactPhone", label: "Contact Phone" },
    { key: "integrationSystem", label: "Integration System" },
    { key: "ownerName", label: "Owner" },
    { key: "description", label: "Description" },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
      <div className="space-y-4">
        <Card className="border-emerald-200/80 dark:border-emerald-900/50">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase text-emerald-800 dark:text-emerald-300">
                Salesforce · Case
              </p>
              <CardTitle className="text-lg">
                {display.subject}{" "}
                <span className="text-sm font-normal text-zinc-500">#{display.caseNumber}</span>
              </CardTitle>
            </div>
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900 dark:bg-amber-950 dark:text-amber-100">
              Sandbox view
            </span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {fields.map((f) => (
              <div key={f.key} className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium text-zinc-500">{f.label}</p>
                  <Button
                    type="button"
                    variant="ghost"
                    className="h-7 px-2 text-[11px]"
                    onClick={() => setFocusField(String(f.key))}
                  >
                    Field help
                  </Button>
                </div>
                <p className="mt-1 whitespace-pre-wrap text-sm text-zinc-900 dark:text-zinc-100">
                  {display[f.key]}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div className="lg:sticky lg:top-24 lg:self-start">
        <Card className="h-[calc(100vh-8rem)] overflow-y-auto">
          <FabricChatPanel
            title="Salesforce Buddy"
            subtitle="Same fabric · intern-safe corpus · metadata + SOP grounding"
            defaultExperience="buddy"
            role={role}
            projectId={activeProjectId}
            caseId={record.id}
            focusedField={focusField}
            suggestedModes={[
              { label: "Explain this page", mode: "explain_page" },
              {
                label: "Before escalating?",
                mode: "qa",
                message: "What should I do before escalating?",
              },
              { label: "Zero-onboarding pack", mode: "zero_onboarding" },
              { label: "Safe example", mode: "qa", message: "Show me a safe example" },
            ]}
          />
          {focusField && (
            <p className="mt-2 text-xs text-zinc-500">
              Focus field for next message:{" "}
              <span className="font-mono text-zinc-800 dark:text-zinc-200">{focusField}</span>
            </p>
          )}
        </Card>
      </div>
    </div>
  );
}
