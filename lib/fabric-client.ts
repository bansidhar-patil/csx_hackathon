import type { FabricQueryInput, FabricQueryResult } from "@/types/fabric";

export async function callFabric(
  body: FabricQueryInput,
): Promise<FabricQueryResult> {
  const res = await fetch("/api/fabric", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as {
      error?: string;
      traceId?: string;
    };
    throw new Error(err.error || `Fabric error ${res.status} ${err.traceId || ""}`);
  }
  return res.json() as Promise<FabricQueryResult>;
}
