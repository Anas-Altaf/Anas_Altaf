"use client";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="h-full w-full flex items-center justify-center text-neutral-500 dark:text-neutral-300 hover:text-[var(--p-hover)] transition-colors"
    >
      {theme === "dark" ? <Sun className="h-full w-full" /> : <Moon className="h-full w-full" />}
    </button>
  );
}
