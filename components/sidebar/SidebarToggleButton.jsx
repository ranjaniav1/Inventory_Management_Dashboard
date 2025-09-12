"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import CustomButton from "../common/CustomButton";



export default function SidebarToggleButton({ collapsed, setCollapsed }) {
    return (
        <CustomButton
            onClick={() => setCollapsed(!collapsed)}
            className="p-1 rounded hover:bg-gray-200 transition w-full flex justify-center"
            size="icon"
            icon={collapsed ? <ChevronRight /> : <ChevronLeft />} />

    );
}
