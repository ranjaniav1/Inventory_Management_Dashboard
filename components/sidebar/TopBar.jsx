"use client";

import { Bell, PanelLeft, User, Settings, Send } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useSidebar } from "@/app/context/SidebarContext";
import { ThemeToggle } from "./ThemeToggleButton";
import { useUser } from "@/app/context/UserContext";
import CustomInput from "../common/CustomInpt";
import AuthDialog from "../dialog/AuthDialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import CustomButton from "../common/CustomButton";
import { linkTelegram } from "@/services/user";
import toast from "react-hot-toast";
import { useState } from "react";

export default function Topbar() {
  const { collapsed, toggleCollapsed } = useSidebar();
  const { user } = useUser();
  const [loading, setLoading] = useState(false);

  const handleTelegramChat = async () => {
    if (!user) {
      toast.error("Please login first to connect Telegram");
      return; // ⬅️ stop here
    }

    setLoading(true);
    try {
      const link = await linkTelegram();
      if (link) {
        window.open(link, "_blank");
      } else {
        toast.error("No Telegram link received");
      }
    } catch (error) {
      toast.error("Failed to generate Telegram link");
    } finally {
      setLoading(false);
    }
  };
  return (
    <header className="flex items-center justify-between h-16 px-6 border-b shadow-sm  text-[var(--foreground)] transition-colors duration-300 bg-[var(--nav-background)]">
      {/* Left: Sidebar toggle */}
      <div className="flex items-center gap-4">
        <CustomButton
          onClick={toggleCollapsed}
          icon={<PanelLeft className="text-[var(--chart-2)]" />}
          className="bg-[var(--card)] p-2 rounded"
        />
        <CustomInput
          type="text"
          placeholder="Search..."
          className="w-64 h-10"
        />
      </div>

      {/* Right: Search + icons + user */}
      <div className="flex items-center gap-4">
        <CustomButton
          icon={<Bell className="text-[var(--chart-1)]" />}
          className="bg-[var(--card)] p-2 rounded border"
          variant="default"
        />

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
                <div className="hidden md:flex flex-col leading-tight ">
                  <span className="font-medium text-[var(--chart-2)]">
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
              {/* 🔹 Telegram Chat */}
              <DropdownMenuItem
                onClick={handleTelegramChat}
                className="cursor-pointer hover:bg-blue-100 hover:text-blue-600"
              >
                <Send className="w-4 h-4 mr-2" />
                {loading ? "Loading..." : "Chat with Telegram"}
              </DropdownMenuItem>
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
    </header>
  );
}
