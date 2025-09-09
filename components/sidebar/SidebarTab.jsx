"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";


export default function SidebarTab({
  name,
  href,
  icon,
  collapsed = false,
  subIcon,
  onClick,
  isActive,
}) {
  const pathname = usePathname();
  const active = isActive ?? pathname === href;

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`
        flex items-center justify-between rounded-md transition
        ${collapsed ? "px-0 py-3" : "px-4 py-2"}
        ${active
          ? "bg-[var(--sidebar-primary)] text-[var(--sidebar-primary-foreground)]"
          : "text-[var(--sidebar-foreground)] hover:bg-[var(--sidebar-accent)] hover:text-[var(--sidebar-accent-foreground)]"
        }
      `}
    >
      <span
        className={`flex items-center justify-center p-2 rounded-md transition
        ${collapsed ? "w-full" : ""}`}
      >
        {icon}
        {!collapsed && <span className="ml-4 text-md font-medium">{name}</span>}
      </span>
      {!collapsed && subIcon && <span className="ml-2">{subIcon}</span>}
    </Link>
  );
}
