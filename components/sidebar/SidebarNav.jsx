"use client";

import { Search, LogIn } from "lucide-react";
import { Input } from "@/components/ui/input"; // ShadCN input



export default function SidebarNav({ collapsed }) {
  return (
    <div className="flex items-center justify-between p-4 border-b">
      {!collapsed && <span className="font-bold text-lg">Inventory</span>}
      <div className={`flex items-center gap-2 ${collapsed ? "flex-col" : ""}`}>
        {/* {!collapsed && <Input placeholder="Search..." className="w-32" />} */}
        {/* <button className="p-2 rounded hover:bg-gray-200 transition">
          <LogIn />
        </button> */}
      </div>
    </div>
  );
}
