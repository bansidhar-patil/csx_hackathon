import { executeFabricQuery } from "@/lib/intelligence/fabric";
import type { FabricMode, FabricQueryInput, Role, Experience } from "@/types/fabric";
import { NextResponse } from "next/server";

const ROLES: Role[] = ["intern", "team_lead", "architect", "manager"];
const EXPERIENCES: Experience[] = ["buddy", "copilot"];
const MODES: FabricMode[] = [
  "zero_onboarding",
  "explain_page",
  "qa",
  "risk_review",
  "cross_project",
  "knowledge_capture",
];

function isRole(s: string): s is Role {
  return ROLES.includes(s as Role);
}
function isExperience(s: string): s is Experience {
  return EXPERIENCES.includes(s as Experience);
}
function isMode(s: string): s is FabricMode {
  return MODES.includes(s as FabricMode);
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<FabricQueryInput>;
    const {
      experience,
      role,
      mode,
      projectId,
      caseId,
      focusedField,
      message,
      clientTraceId,
    } = body;

    if (!experience || !isExperience(experience)) {
      return NextResponse.json({ error: "Invalid experience" }, { status: 400 });
    }
    if (!role || !isRole(role)) {
      return NextResponse.json({ error: "Invalid role" }, { status: 400 });
    }
    if (!mode || !isMode(mode)) {
      return NextResponse.json({ error: "Invalid mode" }, { status: 400 });
    }
    if (!projectId || typeof projectId !== "string") {
      return NextResponse.json({ error: "projectId required" }, { status: 400 });
    }

    const result = await executeFabricQuery({
      experience,
      role,
      mode,
      projectId,
      caseId,
      focusedField,
      message,
      clientTraceId,
    });

    return NextResponse.json(result);
  } catch (e) {
    const traceId =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `err-${Date.now()}`;
    console.error("fabric error", traceId, e);
    return NextResponse.json(
      { error: "Fabric execution failed", traceId },
      { status: 500 },
    );
  }
}
