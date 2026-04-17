"use client";

import { Button } from "@/components/ui/button";
import { useRoleContext } from "@/contexts/role-context";
import type { Experience, Role } from "@/types/fabric";

const roles: Role[] = ["intern", "team_lead", "architect", "manager"];

export function RoleSwitcher() {
  const { role, setRole, experience, setExperience, activeProjectId, setActiveProjectId } =
    useRoleContext();

  return (
    <div className="flex flex-wrap items-center gap-2">
      <select
        className="rounded-lg border border-zinc-300 bg-white px-2 py-1.5 text-xs dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
        value={activeProjectId}
        onChange={(e) => setActiveProjectId(e.target.value)}
        aria-label="Active project"
      >
        <option value="proj-csx-nova">Nova — Order-to-Cash</option>
        <option value="proj-csx-polaris">Polaris — TMS Hardening</option>
      </select>
      <div className="flex rounded-lg border border-zinc-200 p-0.5 dark:border-zinc-800">
        {roles.map((r) => (
          <Button
            key={r}
            type="button"
            variant={role === r ? "primary" : "ghost"}
            className="px-2 py-1 text-xs capitalize"
            onClick={() => setRole(r)}
          >
            {r.replaceAll("_", " ")}
          </Button>
        ))}
      </div>
      <div className="flex rounded-lg border border-zinc-200 p-0.5 dark:border-zinc-800">
        {(["buddy", "copilot"] as Experience[]).map((ex) => (
          <Button
            key={ex}
            type="button"
            variant={experience === ex ? "secondary" : "ghost"}
            className="px-2 py-1 text-xs capitalize"
            onClick={() => setExperience(ex)}
          >
            {ex}
          </Button>
        ))}
      </div>
    </div>
  );
}
