"use client";

import { Activity } from "lucide-react";

export default function SidebarNav({ collapsed }) {
  return (
    <div
      className={`flex items-center border-b transition-all duration-200 
        ${collapsed ? "justify-center px-0 " : "justify-start px-4"} h-16 text-[var(--sidebar-foreground)]`}
    >
      <div
        className={`
          flex items-center justify-center pl-2 transition-all duration-300
          ${collapsed ? "w-full" : ""}
        `}
      >
        <Activity className="text-[var(--sidebar-foreground)]" />
        {!collapsed && (
          <span className="ml-6 font-bold text-lg transition-all duration-200">
            Inventory
          </span>
        )}
      </div>
    </div>
  );
}
