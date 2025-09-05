"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SidebarTab({ name, href, icon, collapsed }) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`
        flex items-center  rounded-md transition
        ${collapsed ? "px-0 py-3" : "px-4 py-2"}
        ${isActive
          ? "bg-[var(--sidebar-primary)] text-[var(--sidebar-primary-foreground)]"
          : "text-[var(--sidebar-foreground)] hover:bg-[var(--sidebar-accent)] hover:text-[var(--sidebar-accent-foreground)]"
        }
      `}
    >
      <span
        className={`
          flex items-center justify-center p-2 rounded-md transition
          ${collapsed ? "w-full" : ""}
          hover:bg-[var(--sidebar-accent)]
        `}
      >
        {icon}
      </span>

      {!collapsed && (
        <span className="ml-4 text-md font-medium transition-all duration-200">
          {name}
        </span>
      )}
    </Link>
  );
}
