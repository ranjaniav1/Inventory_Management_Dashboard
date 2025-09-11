"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";
import CustomButton from "../common/CustomButton";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Ensure this only runs on the client
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    // Avoid hydration mismatch
    return <CustomButton aria-label="Toggle Theme"
      ia-label="Toggle Theme"
    />;

  }

  return (
    <CustomButton
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      icon={theme === "dark" ? <Sun /> : <Moon />}
      className="p-2 rounded-md border bg-[var(--card)] text-[var(--chart-3)] cursor-pointer"
      aria-label="Toggle Theme"
     
      variant="default"
    />
  );
}
