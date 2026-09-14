"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  // Match the pre-paint default so the control does not briefly report light
  // while the page is already rendered in dark mode.
  const [dark, setDark] = useState(true);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem("theme");
    } catch {
      stored = null;
    }
    const enabled = stored === "light" ? false : true;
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
