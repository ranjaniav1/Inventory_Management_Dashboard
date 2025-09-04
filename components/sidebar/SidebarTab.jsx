"use client";

import Link from "next/link";

export default function SidebarTab({ name, href, icon, collapsed }) {
  return (
    <Link
      href={href}
      className={`flex items-center rounded-md transition px-4 py-2 hover:bg-[var(--muted)] text-[var(--sidebar-foreground)]`}
    >
      {/* Icon hover always */}
      <span className="p-2 rounded-md transition hover:bg-[var(--muted)]">
        {icon}
      </span>

      {/* Name hides when collapsed, spacing remains */}
      <span className="ml-6 text-sm font-medium transition-all duration-200">

        {name}
      </span>
    </Link>
  );
}
