"use client";

import type { Experience, Role } from "@/types/fabric";
import { createContext, useCallback, useContext, useMemo, useState } from "react";

const ROLE_KEY = "csx-fabric-role";
const EXPERIENCE_KEY = "csx-fabric-experience";
const PROJECT_KEY = "csx-fabric-project";

interface RoleContextValue {
  role: Role;
  setRole: (r: Role) => void;
  experience: Experience;
  setExperience: (e: Experience) => void;
  activeProjectId: string;
  setActiveProjectId: (id: string) => void;
}

const RoleContext = createContext<RoleContextValue | null>(null);

function readStoredRole(): Role {
  if (typeof window === "undefined") return "intern";
  const r = localStorage.getItem(ROLE_KEY) as Role | null;
  return r && ["intern", "team_lead", "architect", "manager"].includes(r) ? r : "intern";
}

function readStoredExperience(): Experience {
  if (typeof window === "undefined") return "buddy";
  const e = localStorage.getItem(EXPERIENCE_KEY) as Experience | null;
  return e && ["buddy", "copilot"].includes(e) ? e : "buddy";
}

function readStoredProject(): string {
  if (typeof window === "undefined") return "proj-csx-nova";
  return localStorage.getItem(PROJECT_KEY) || "proj-csx-nova";
}

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<Role>(readStoredRole);
  const [experience, setExperienceState] = useState<Experience>(readStoredExperience);
  const [activeProjectId, setProjectState] = useState(readStoredProject);

  const setRole = useCallback((r: Role) => {
    setRoleState(r);
    localStorage.setItem(ROLE_KEY, r);
  }, []);

  const setExperience = useCallback((e: Experience) => {
    setExperienceState(e);
    localStorage.setItem(EXPERIENCE_KEY, e);
  }, []);

  const setActiveProjectId = useCallback((id: string) => {
    setProjectState(id);
    localStorage.setItem(PROJECT_KEY, id);
  }, []);

  const value = useMemo(
    () => ({
      role,
      setRole,
      experience,
      setExperience,
      activeProjectId,
      setActiveProjectId,
    }),
    [role, setRole, experience, setExperience, activeProjectId, setActiveProjectId],
  );

  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>;
}

export function useRoleContext() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRoleContext must be used within RoleProvider");
  return ctx;
}
