import type { ReasoningStep } from "@/types/fabric";

export function nowIso(): string {
  return new Date().toISOString();
}

export function createTrace(): ReasoningStep[] {
  return [];
}

export function pushTrace(
  trace: ReasoningStep[],
  step: string,
  detail: string,
): void {
  trace.push({ step, detail, timestamp: nowIso() });
}
