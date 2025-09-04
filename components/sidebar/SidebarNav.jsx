"use client";

import { Activity } from "lucide-react";

export default function SidebarNav({ collapsed }) {
  return (
    <div
      className={`flex items-center border-b transition-all duration-300 
        ${collapsed ? "justify-center px-4 py-5" : "justify-between px-6 py-5"}`}
    >
      <div className="flex items-center">
        <Activity />
        <span
          className={`ml-2 font-bold text-lg transition-all duration-300 ${collapsed ? "hidden" : "inline-block"
            }`}
        >
          Inventory
        </span>
      </div>
    </div>
  );
}
