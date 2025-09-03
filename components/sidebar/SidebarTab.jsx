"use client";

import Link from "next/link";

export default function SidebarTab({ name, href, icon, collapsed }) {
  return (
    <Link
      href={href}
      className={`flex items-center rounded-md transition 
        ${collapsed ? "justify-center px-2" : "gap-3 px-4 py-2 hover:bg-[var(--muted)]"} 
        text-[var(--sidebar-foreground)]`}
    >
      {/* Icon hover only when collapsed */}
      <span
        className={`p-2 rounded-md transition ${
          collapsed ? "hover:bg-[var(--muted)]" : ""
        }`}
      >
        {icon}
      </span>

      {/* Name hides when collapsed */}
      {!collapsed && <span className="text-sm font-medium">{name}</span>}
    </Link>
  );
}
