"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const storageKey = "neatve-theme";

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  window.localStorage.setItem(storageKey, theme);
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem(storageKey) as Theme | null;
    const activeTheme = savedTheme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = activeTheme;
    setTheme(activeTheme);
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    applyTheme(nextTheme);
  }

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={`Switch to ${theme === "dark" ? "white" : "dark"} mode`}
      aria-pressed={theme === "dark"}
      onClick={toggleTheme}
    >
      <span>{theme === "dark" ? "White" : "Dark"}</span>
      <i aria-hidden />
    </button>
  );
}
