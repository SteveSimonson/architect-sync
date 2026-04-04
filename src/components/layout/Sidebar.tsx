"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Dashboard", icon: "dashboard", href: "/" },
  { label: "Settings", icon: "settings", href: "/settings" },
  { label: "Activity Log", icon: "history", href: "/activity" },
  { label: "Support", icon: "help", href: "/support" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex h-screen w-64 fixed left-0 top-0 bg-surface-container-low flex-col py-6 px-4 gap-2 z-40">
      <div className="px-4 mb-8">
        <h1 className="text-lg font-black text-primary-container font-headline">
          Fluid Architect
        </h1>
        <p className="text-xs text-on-secondary-container opacity-70">
          Sync Engine
        </p>
      </div>

      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200 ease-in-out ${
                isActive
                  ? "bg-white text-primary-container shadow-sm font-semibold"
                  : "text-on-secondary-container hover:text-primary-container hover:bg-white/50"
              }`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto px-0">
        <button className="w-full primary-gradient text-on-primary py-3 rounded-lg font-semibold text-sm shadow-lg hover:scale-[0.98] active:opacity-80 transition-all flex items-center justify-center gap-2">
          <span className="material-symbols-outlined">add</span>
          New Integration
        </button>
      </div>
    </aside>
  );
}
