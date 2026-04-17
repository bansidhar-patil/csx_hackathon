"use client";

import { useState } from "react";
import { Card, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { callFabric } from "@/lib/fabric-client";
import { useRoleContext } from "@/contexts/role-context";
import { MarkdownLite } from "@/components/fabric/MarkdownLite";
import { Skeleton } from "@/components/ui/skeleton";

export default function KnowledgePage() {
  const { role, experience, activeProjectId } = useRoleContext();
  const [notes, setNotes] = useState(
    "Meeting notes: Reviewed TMS throttling. Decision: prototype backoff with jitter. Action: Jordan to spike by Apr 18.",
  );
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function capture() {
    setLoading(true);
    setResult(null);
    try {
      const res = await callFabric({
        experience: experience === "buddy" ? "copilot" : experience,
        role,
        mode: "knowledge_capture",
        projectId: activeProjectId,
        message: notes,
      });
      setResult(res.answerMarkdown);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Auto knowledge capture</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Simulate meeting notes / KT drops. Output is chunked for Buddy (safe onboarding) and
          Copilot (delivery memory) with approval workflow stubbed.
        </p>
      </div>
      <Card>
        <CardTitle>Paste notes or transcript</CardTitle>
        <textarea
          className="mt-3 min-h-[160px] w-full rounded-lg border border-zinc-300 bg-white p-3 text-sm dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
        <Button className="mt-3" type="button" onClick={() => void capture()} disabled={loading}>
          Generate capture preview
        </Button>
      </Card>
      {loading && <Skeleton className="h-40 w-full" />}
      {result && (
        <Card>
          <CardTitle>Fabric output</CardTitle>
          <div className="mt-2">
            <MarkdownLite content={result} />
          </div>
        </Card>
      )}
    </div>
  );
}
