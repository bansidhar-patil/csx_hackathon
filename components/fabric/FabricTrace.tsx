"use client";

import type { FabricQueryResult } from "@/types/fabric";
import { Card, CardTitle } from "@/components/ui/card";

export function FabricTrace({ result }: { result: FabricQueryResult | null }) {
  if (!result) return null;
  return (
    <Card className="mt-3 border-dashed">
      <CardTitle>Reasoning trace (auditability)</CardTitle>
      <ol className="mt-2 space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
        {result.trace.map((s, i) => (
          <li key={i}>
            <span className="font-medium text-zinc-800 dark:text-zinc-200">{s.step}</span>
            {": "}
            {s.detail}
            <span className="text-zinc-400"> — {s.timestamp}</span>
          </li>
        ))}
      </ol>
      {result.restrictions.length > 0 && (
        <div className="mt-2 text-xs text-amber-800 dark:text-amber-200">
          <span className="font-medium">Restrictions: </span>
          {result.restrictions.join(" ")}
        </div>
      )}
    </Card>
  );
}
