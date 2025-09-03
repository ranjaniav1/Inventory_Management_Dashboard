"use client";

import { LogIn } from "lucide-react";

export default function SidebarNav({ collapsed, setCollapsed }) {
  return (
    <div className="flex items-center justify-between p-2 pl-4 border-b">
      {!collapsed && <span className="font-bold text-lg">Inventory</span>}

      <div className={`flex items-center gap-1 ${collapsed ? "flex-col" : ""}`}>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-3 rounded hover:bg-[var(--muted)] transition"
        >
          <LogIn />
        </button>
      </div>
    </div>
  );
}
