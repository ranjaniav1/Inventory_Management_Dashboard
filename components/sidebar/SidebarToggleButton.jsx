"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";



export default function SidebarToggleButton({ collapsed, setCollapsed }) {
    return (
        <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1 rounded hover:bg-gray-200 transition w-full flex justify-center"
        >
            {collapsed ? <ChevronRight /> : <ChevronLeft />}
        </button>
    );
}
