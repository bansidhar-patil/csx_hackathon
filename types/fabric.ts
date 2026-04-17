export type Role = "intern" | "team_lead" | "architect" | "manager";

export type Experience = "buddy" | "copilot";

export type FabricMode =
  | "zero_onboarding"
  | "explain_page"
  | "qa"
  | "risk_review"
  | "cross_project"
  | "knowledge_capture";

export interface FabricQueryInput {
  experience: Experience;
  role: Role;
  mode: FabricMode;
  projectId: string;
  caseId?: string;
  focusedField?: string;
  message?: string;
  clientTraceId?: string;
}

export type SourceType =
  | "metadata"
  | "sop"
  | "brd"
  | "kt"
  | "meeting"
  | "decision_log"
  | "pattern"
  | "project_signal"
  | "reusable_asset"
  | "governance"
  | "sanitized_knowledge"
  | "case_snapshot";

export interface SourceRef {
  id: string;
  title: string;
  sourceType: SourceType;
  excerpt: string;
  projectId?: string;
  confidence: number;
}

export interface Badge {
  id: string;
  label: string;
  variant: "info" | "success" | "warning" | "danger";
}

export interface ReasoningStep {
  step: string;
  detail: string;
  timestamp: string;
}

export interface RiskItem {
  id: string;
  title: string;
  severity: "low" | "medium" | "high";
  rationale: string;
  workstream?: string;
}

export interface PatternItem {
  id: string;
  name: string;
  similarity: number;
  approach: string;
  reuseHint: string;
  abstractedForIntern?: boolean;
}

export interface FabricStructured {
  checklist?: string[];
  risks?: RiskItem[];
  patterns?: PatternItem[];
  nextActions?: string[];
  onboarding?: {
    summary: string;
    roleTasks: string[];
    learningPath: string[];
    keyTerms: { term: string; definition: string }[];
    firstWeekChecklist: string[];
    escalation: string[];
    sopRefs: string[];
  };
}

export interface FabricQueryResult {
  answerMarkdown: string;
  structured: FabricStructured;
  badges: Badge[];
  sources: SourceRef[];
  trace: ReasoningStep[];
  restrictions: string[];
  maskedFields: string[];
}
