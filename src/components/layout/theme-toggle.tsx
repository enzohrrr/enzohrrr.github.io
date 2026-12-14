"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { flushSync } from "react-dom";

import { Button } from "@/components/ui/button";

const DARK_THEME = "dark";
const LIGHT_THEME = "light";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function canAnimateThemeChange() {
  return (
    "startViewTransition" in document &&
    !window.matchMedia(REDUCED_MOTION_QUERY).matches
  );
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = () => {
    const nextTheme = resolvedTheme === DARK_THEME ? LIGHT_THEME : DARK_THEME;

    if (!canAnimateThemeChange()) {
      setTheme(nextTheme);
      return;
    }

    document.startViewTransition(() => flushSync(() => setTheme(nextTheme)));
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Toggle theme"
      onClick={toggleTheme}
    >
      <span className="theme-toggle-icon flex">
        <Sun className="hidden size-4.5 dark:block" />
        <Moon className="size-4.5 dark:hidden" />
      </span>
    </Button>
  );
}
