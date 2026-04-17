"use client";

import { useCallback, useState } from "react";
import { callFabric } from "@/lib/fabric-client";
import type { FabricMode, FabricQueryInput, FabricQueryResult } from "@/types/fabric";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { BadgePill } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { MarkdownLite } from "./MarkdownLite";
import { FabricTrace } from "./FabricTrace";
import { EmptyState } from "@/components/ui/empty-state";
import { Bot, Sparkles } from "lucide-react";

export function FabricChatPanel(props: {
  title: string;
  subtitle: string;
  defaultExperience: FabricQueryInput["experience"];
  role: FabricQueryInput["role"];
  projectId: string;
  caseId?: string;
  focusedField?: string;
  suggestedModes?: { label: string; mode: FabricMode; message?: string }[];
}) {
  const [message, setMessage] = useState("");
  const [mode, setMode] = useState<FabricMode>("qa");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<FabricQueryResult | null>(null);

  const run = useCallback(
    async (m: FabricMode, msg?: string) => {
      setLoading(true);
      setError(null);
      try {
        const res = await callFabric({
          experience: props.defaultExperience,
          role: props.role,
          mode: m,
          projectId: props.projectId,
          caseId: props.caseId,
          focusedField: props.focusedField,
          message: msg ?? message,
          clientTraceId:
            typeof crypto !== "undefined" && "randomUUID" in crypto
              ? crypto.randomUUID()
              : undefined,
        });
        setResult(res);
        setMode(m);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Unknown error");
        setResult(null);
      } finally {
        setLoading(false);
      }
    },
    [message, props],
  );

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-50">
            <Sparkles className="h-4 w-4 text-emerald-600" />
            <h2 className="text-sm font-semibold">{props.title}</h2>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">{props.subtitle}</p>
        </div>
        <Bot className="h-5 w-5 text-zinc-400" aria-hidden />
      </div>

      {props.suggestedModes && props.suggestedModes.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {props.suggestedModes.map((s) => (
            <Button
              key={s.label}
              variant="secondary"
              className="text-xs"
              type="button"
              onClick={() => {
                if (s.message) setMessage(s.message);
                void run(s.mode, s.message);
              }}
            >
              {s.label}
            </Button>
          ))}
        </div>
      )}

      <div className="flex gap-2">
        <textarea
          className="min-h-[72px] flex-1 resize-y rounded-lg border border-zinc-300 bg-white p-2 text-sm text-zinc-900 shadow-inner focus:border-emerald-600 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
          placeholder="Ask the fabric…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-label="Fabric message"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={() => void run(mode)} disabled={loading}>
          Send
        </Button>
        <select
          className="rounded-lg border border-zinc-300 bg-white px-2 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
          value={mode}
          onChange={(e) => setMode(e.target.value as FabricMode)}
          aria-label="Fabric mode"
        >
          <option value="qa">Context Q&amp;A</option>
          <option value="explain_page">Explain page</option>
          <option value="zero_onboarding">Zero-onboarding</option>
          <option value="risk_review">Risk review</option>
          <option value="cross_project">Cross-project</option>
          <option value="knowledge_capture">Knowledge capture</option>
        </select>
      </div>

      {loading && (
        <div className="space-y-2">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      )}

      {error && (
        <Card className="border-rose-200 bg-rose-50 dark:border-rose-900 dark:bg-rose-950/40">
          <CardTitle>Something went wrong</CardTitle>
          <p className="mt-1 text-sm text-rose-900 dark:text-rose-100">{error}</p>
        </Card>
      )}

      {!loading && !error && !result && (
        <EmptyState
          title="No response yet"
          description="Run a suggested prompt or type a question. The same intelligence fabric powers Buddy and Copilot with different governance."
        />
      )}

      {result && (
        <Card>
          <div className="flex flex-wrap gap-2">
            {result.badges.map((b) => (
              <BadgePill key={b.id} badge={b} />
            ))}
          </div>
          {result.maskedFields.length > 0 && (
            <p className="mt-2 text-xs text-zinc-500">
              Masked / restricted fields: {result.maskedFields.join(", ")}
            </p>
          )}
          <div className="mt-3">
            <MarkdownLite content={result.answerMarkdown} />
          </div>
          {result.sources.length > 0 && (
            <div className="mt-4 border-t border-zinc-200 pt-3 dark:border-zinc-800">
              <CardTitle>Sources</CardTitle>
              <ul className="mt-2 space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
                {result.sources.map((s) => (
                  <li key={s.id}>
                    <span className="font-medium text-zinc-800 dark:text-zinc-200">
                      [{s.sourceType}]
                    </span>{" "}
                    {s.title}{" "}
                    <span className="text-zinc-400">
                      ({Math.round(s.confidence * 100)}% match)
                    </span>
                    <div className="text-zinc-500">{s.excerpt}</div>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <FabricTrace result={result} />
        </Card>
      )}
    </div>
  );
}
