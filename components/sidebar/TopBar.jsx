"use client";

import { Bell, LogIn } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Topbar() {
  // Example: check login state
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <header className="flex items-center justify-between h-16 px-6 border-b bg-white shadow-sm">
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
        <button className="p-2 rounded-full hover:bg-gray-100 transition">
          <Bell className="h-5 w-5" />
        </button>

        {/* Auth: login or avatar */}
        {!isLoggedIn ? (
          <Button onClick={() => setIsLoggedIn(true)} className="flex items-center gap-2">
            <LogIn className="h-4 w-4" />
            Login
          </Button>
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
