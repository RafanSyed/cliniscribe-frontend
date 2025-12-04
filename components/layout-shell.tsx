"use client";

import Link from "next/link";
import { ReactNode } from "react";
import { usePathname } from "next/navigation";

type LayoutShellProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export default function LayoutShell({
  title,
  subtitle,
  children,
}: LayoutShellProps) {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "Notes" },
    { href: "/patients", label: "Patients" },
    { href: "/wounds", label: "Wound images" },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r border-slate-800 bg-slate-950/90">
        <div className="px-5 py-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-sky-500 flex items-center justify-center text-xs font-bold">
              CS
            </div>
            <div>
              <p className="text-sm font-semibold tracking-tight">
                CliniScribe AI
              </p>
              <p className="text-[11px] text-slate-400">
                Clinical note assistant
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 text-sm space-y-1">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  "block w-full px-3 py-2 rounded-xl transition",
                  isActive
                    ? "bg-slate-900 text-slate-100 font-medium"
                    : "text-slate-400 hover:bg-slate-900/60",
                ].join(" ")}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="px-4 pb-4 text-[11px] text-slate-500">
          Prototype • Local only
        </div>
      </aside>

      {/* Main content */}
      <section className="flex-1 flex flex-col">
        {/* Top bar */}
        <header className="border-b border-slate-800 bg-slate-950/70 backdrop-blur flex items-center justify-between px-4 md:px-6 py-3">
          <div>
            <h1 className="text-base md:text-lg font-semibold tracking-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs md:text-sm text-slate-400">{subtitle}</p>
            )}
          </div>
        </header>

        {/* Page body */}
        <div className="flex-1 p-4 md:p-6">{children}</div>
      </section>
    </main>
  );
}
