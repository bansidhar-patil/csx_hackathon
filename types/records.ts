export interface SFField {
  apiName: string;
  label: string;
  type: string;
  helpText: string;
  sensitive: boolean;
  internVisible: boolean;
}

export interface SFObject {
  apiName: string;
  label: string;
  description: string;
  fields: SFField[];
}

export interface CaseRecord {
  id: string;
  caseNumber: string;
  subject: string;
  status: string;
  priority: string;
  accountName: string;
  contactEmail: string;
  contactPhone: string;
  description: string;
  ownerName: string;
  projectId: string;
  integrationSystem: string;
  lastModified: string;
}

export interface Project {
  id: string;
  name: string;
  code: string;
  phase: string;
  health: "green" | "yellow" | "red";
  lead: string;
}

export interface UserRoleRow {
  id: string;
  name: string;
  email: string;
  role: string;
  permissions: string[];
}
