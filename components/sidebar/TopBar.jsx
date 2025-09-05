"use client";

import { Bell, PanelLeft, LogOut, Settings, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useSidebar } from "@/app/context/SidebarContext";
import { ThemeToggle } from "./ThemeToggleButton";
import { useUser } from "@/app/context/UserContext";
import AuthDialog from "../dialog/AuthDialog";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";

export default function Topbar() {
  const { collapsed, toggleCollapsed } = useSidebar();
  const { user, setUser } = useUser();

  return (
    <header className="flex items-center justify-between h-16 px-6 border-b shadow-sm   bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">

      {/* Left: Sidebar toggle */}
      <div className="flex items-center gap-1">
        <button
          onClick={toggleCollapsed}
          className="p-2 rounded hover:bg-[var(--muted)] transition-colors duration-200"
        >
          <PanelLeft />
        </button>
      </div>

      {/* Right: Search + icons + user */}
      <div className="flex items-center gap-4">
        <Input type="text" placeholder="Search..." className="w-64" />

        <button className="p-2 rounded border hover:bg-[var(--muted)] transition-colors duration-200">
          <Bell />
        </button>

        <ThemeToggle />

        {!user ? (
          <AuthDialog onLoginSuccess={user} />
        ) : (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="flex items-center gap-2 cursor-pointer">
                <Avatar className="h-9 w-9">
                  {user.avatar ? (
                    <AvatarImage src={user.avatar} alt={user.user_name} />
                  ) : (
                    <AvatarFallback>
                      {user.user_name?.[0]?.toUpperCase()}
                    </AvatarFallback>
                  )}
                </Avatar>
                <div className="hidden md:flex flex-col leading-tight">
                  <span className="font-medium">
                    {user.business_name ?? user.username}
                  </span>
                  <span className="text-xs text-[var(--muted-foreground)] capitalize">
                    {user.role}
                  </span>
                </div>
              </div>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w-56 p-2 bg-[var(--background)] text-[var(--foreground)]">
              {/* User info */}
              <DropdownMenuLabel className="flex flex-col items-start gap-1">
                <p className="font-medium">{user?.username}</p>
                <p className="text-xs text-[var(--muted-foreground)]">{user.email}</p>
              </DropdownMenuLabel>

              <DropdownMenuSeparator />

              {/* Actions */}
              <DropdownMenuItem className="cursor-pointer hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]">
                <User className="w-4 h-4 mr-2" /> Edit Profile
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]">
                <Settings className="w-4 h-4 mr-2" /> Settings
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              {/* <DropdownMenuItem
                onClick={logout}
                className="text-red-600 cursor-pointer focus:text-red-600"
              >
                <LogOut className="w-4 h-4 mr-2" /> Logout
              </DropdownMenuItem> */}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header >
  );
}
