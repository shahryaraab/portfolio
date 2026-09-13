"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem("theme");
    } catch {
      stored = null;
    }
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const enabled = stored ? stored === "dark" : prefersDark;
    document.documentElement.classList.toggle("dark", enabled);
    setDark(enabled);
  }, []);

  function toggleTheme() {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      window.localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Storage unavailable; the chosen theme still applies for this session.
    }
    setDark(next);
  }

  return (
    <button className="icon-button" type="button" onClick={toggleTheme} aria-label={dark ? "Use light theme" : "Use dark theme"} aria-pressed={dark}>
      {dark ? "☼" : "☾"}
    </button>
  );
}
