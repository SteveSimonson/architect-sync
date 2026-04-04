"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const mobileNavItems = [
  { label: "Dashboard", icon: "dashboard", href: "/" },
  { label: "Activity", icon: "history", href: "/activity" },
  { label: "Sync", icon: "sync", href: "#" },
  { label: "Settings", icon: "settings", href: "/settings" },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full glass-panel flex justify-around py-3 px-6 z-50 border-t border-outline-variant/10">
      {mobileNavItems.map((item) => {
        const isActive = pathname === item.href ||
          (item.href !== "/" && item.href !== "#" && pathname.startsWith(item.href));

        return (
          <Link
            key={item.label}
            href={item.href}
            className={`flex flex-col items-center gap-1 ${
              isActive ? "text-primary-container font-bold" : "text-on-secondary-container"
            }`}
          >
            <span
              className="material-symbols-outlined"
              style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
            >
              {item.icon}
            </span>
            <span className="text-[10px] font-medium">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
