// # Client Component: light/dark, saved

"use client";
import { useEffect } from "react";
import { setStoredValue, useStoredValue } from "@/lib/stored-value";
import styles from "./Dashboard.module.css";
const THEMES = ["light", "dark"] as const;
export default function ThemeSwitcher() {
  const theme = useStoredValue("theme", THEMES);
  // Apply the theme to the whole page: the CSS reads data-theme on <html>
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  const next = theme === "light" ? "dark" : "light";
  return (
    <button
      className={styles.button}
      onClick={() => setStoredValue("theme", next)}
    >
      Switch to {next} theme
    </button>
  );
}
