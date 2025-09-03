"use client";

import Link from "next/link";


export default function SidebarTab({ name, href, icon, collapsed }) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 p-3 rounded hover:bg-gray-100 transition ${
        collapsed ? "justify-center" : ""
      }`}
    >
      {icon}
      {!collapsed && <span>{name}</span>}
    </Link>
  );
}
