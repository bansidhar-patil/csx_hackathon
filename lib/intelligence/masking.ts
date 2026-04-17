import governance from "@/data/governance.json";
import type { CaseRecord } from "@/types/records";

export interface MaskResult {
  masked: Record<string, string>;
  maskedFields: string[];
}

function applyPatterns(text: string): { text: string; hit: boolean } {
  let out = text;
  let hit = false;
  for (const p of governance.maskedPatterns) {
    const re = new RegExp(p.regex, "gi");
    if (re.test(out)) {
      hit = true;
      out = out.replace(re, p.replacement);
    }
  }
  return { text: out, hit };
}

export function maskCaseForRole(
  record: CaseRecord,
  role: import("@/types/fabric").Role,
): MaskResult {
  const allow = new Set(governance.internFieldAllowlist.map((f) => f.toLowerCase()));
  const maskedFields: string[] = [];
  const masked: Record<string, string> = {};

  const entries = Object.entries(record) as [string, string][];
  for (const [key, value] of entries) {
    if (typeof value !== "string") continue;
    const keyLower = key.toLowerCase();
    if (role === "intern") {
      if (!allow.has(keyLower)) {
        masked[key] = "[RESTRICTED — intern tier]";
        maskedFields.push(key);
        continue;
      }
    }
    const { text, hit } = applyPatterns(value);
    masked[key] = text;
    if (hit) maskedFields.push(key);
  }

  return { masked, maskedFields };
}

export function maskFreeText(text: string, role: import("@/types/fabric").Role): string {
  if (role !== "intern") return text;
  const { text: out } = applyPatterns(text);
  return out;
}
