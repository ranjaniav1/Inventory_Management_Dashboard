"use client";

import { Bell } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useState } from "react";
import AuthDialog from "../dialog/AuthDialog";
import { ThemeToggle } from "./ThemeToggleButton";

export default function Topbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <header className="flex items-center justify-between h-16 px-6 border-b  shadow-sm">
      {/* Center Search */}
      <div className="flex-1 flex justify-center">
        <Input
          type="text"
          placeholder="Search..."
          className="w-full max-w-md"
        />
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        {/* Notification */}
        <button className="p-2 rounded border hover:bg-[var(--muted)] transition">
          <Bell className="h-5 w-5" />
        </button>
        <ThemeToggle />
        {/* Auth: login or avatar */}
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
