import cases from "@/data/cases.json";
import { CaseWorkspace } from "@/components/salesforce/CaseWorkspace";
import { notFound } from "next/navigation";

export default async function CasePage({
  params,
}: {
  params: Promise<{ caseId: string }>;
}) {
  const { caseId } = await params;
  const record = cases.cases.find((c) => c.id === caseId);
  if (!record) notFound();
  return <CaseWorkspace record={record} />;
}
