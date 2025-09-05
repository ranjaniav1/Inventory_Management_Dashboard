"use client";

import { SidebarProvider } from "./SidebarContext";
import { ThemeProvider } from "./ThemeProvider";
import { UserProvider } from "./UserContext";



export function ClientWrapper({ children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <SidebarProvider>
        <UserProvider>{children}</UserProvider>
      </SidebarProvider>
    </ThemeProvider>
  );
}
