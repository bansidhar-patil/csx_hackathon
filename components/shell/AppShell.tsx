"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Network,
  BookOpen,
  Shield,
  Home,
  Train,
} from "lucide-react";
import { cn } from "@/components/ui/cn";
import { RoleSwitcher } from "./RoleSwitcher";
import { useRoleContext } from "@/contexts/role-context";

const nav = [
  { href: "/", label: "Home", icon: Home },
  { href: "/case/case-demo-001", label: "Case (Buddy)", icon: FileText },
  { href: "/dashboard", label: "Project Copilot", icon: LayoutDashboard },
  { href: "/insights", label: "Cross-project", icon: Network },
  { href: "/knowledge", label: "Knowledge capture", icon: BookOpen },
  { href: "/governance", label: "Governance", icon: Shield },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { role, experience } = useRoleContext();

  return (
    <div className="flex min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-zinc-200 bg-white/90 dark:border-zinc-800 dark:bg-zinc-950/90 md:flex">
        <div className="flex items-center gap-2 border-b border-zinc-200 px-4 py-4 dark:border-zinc-800">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-700 text-white">
            <Train className="h-5 w-5" aria-hidden />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
              CSX AI
            </p>
            <p className="text-sm font-semibold">Delivery Fabric</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {nav.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition",
                  active
                    ? "bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-100"
                    : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900",
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-zinc-200 p-3 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
          <p>
            Active role: <span className="font-medium text-zinc-800 dark:text-zinc-200">{role}</span>
          </p>
          <p>
            Experience:{" "}
            <span className="font-medium text-zinc-800 dark:text-zinc-200">{experience}</span>
          </p>
        </div>
      </aside>
      <div className="flex min-h-screen flex-1 flex-col">
        <header className="sticky top-0 z-20 border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
                CSX Sandbox · Salesforce-inspired
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                One brain · Shared governance · Role-based experiences
              </p>
            </div>
            <RoleSwitcher />
          </div>
          <div className="border-t border-zinc-100 bg-emerald-50/80 px-4 py-2 text-xs text-emerald-950 dark:border-zinc-800 dark:bg-emerald-950/30 dark:text-emerald-50">
            We built a secure, AI-native delivery fabric for CSX that powers both intelligent project
            insights and a safe onboarding copilot—helping teams move faster without exposing sensitive
            data.
          </div>
        </header>
        <main className="flex-1 px-4 py-6 md:px-8">{children}</main>
      </div>
    </div>
  );
}
