// # Client Component: font size and reading mode, saved

"use client";
import { useEffect } from "react";
import { setStoredValue, useStoredValue } from "@/lib/stored-value";
import styles from "./Dashboard.module.css";
const FONT_SIZES = ["medium", "small", "large"] as const;
const READING_MODES = ["comfortable", "compact"] as const;
export default function ReadingPreferences() {
  const fontSize = useStoredValue("fontSize", FONT_SIZES);
  const readingMode = useStoredValue("readingMode", READING_MODES);
  // Apply the preferences to the page: the CSS reads these data attributes
  useEffect(() => {
    document.documentElement.dataset.fontSize = fontSize;
    document.documentElement.dataset.readingMode = readingMode;
  }, [fontSize, readingMode]);
  return (
    <div className={styles.preferences}>
      <label>
        Font size{" "}
        <select
          value={fontSize}
          onChange={(e) => setStoredValue("fontSize", e.target.value)}
        >
          <option value="small">Small</option>
          <option value="medium">Medium</option>
          <option value="large">Large</option>
        </select>
      </label>
      <label>
        Reading mode{" "}
        <select
          value={readingMode}
          onChange={(e) => setStoredValue("readingMode", e.target.value)}
        >
          <option value="comfortable">Comfortable</option>
          <option value="compact">Compact</option>
        </select>
      </label>
    </div>
  );
}
