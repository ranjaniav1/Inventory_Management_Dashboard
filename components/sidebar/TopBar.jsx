'use client'
import { Bell, PanelLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useState } from "react";
import AuthDialog from "../dialog/AuthDialog";
import { ThemeToggle } from "./ThemeToggleButton";
import { useSidebar } from "@/context/SidebarContext";

export default function Topbar() {
  const { collapsed, toggleCollapsed } = useSidebar();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <header className="flex items-center justify-between h-16 p-6 border-b shadow-sm bg-[var(--background)]">
      <div className="flex items-center gap-1">
        <button onClick={toggleCollapsed} className="p-2 rounded hover:bg-[var(--muted)] transition">
          <PanelLeft />
        </button>
      </div>

      <div className="flex-1 flex justify-center">
        <Input type="text" placeholder="Search..." className="w-full max-w-md" />
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 rounded border hover:bg-[var(--muted)] transition">
          <Bell />
        </button>
        <ThemeToggle />
        {!isLoggedIn ? (
          <AuthDialog onLoginSuccess={() => setIsLoggedIn(true)} />
        ) : (
          <Avatar className="cursor-pointer">
            <AvatarImage src="https://github.com/shadcn.png" alt="User" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        )}
      </div>
    </header>
  );
}
