// # All / Active / Completed

"use client";
import { useTodoStore, type Filter } from "@/stores/todoStore";
import styles from "./Todo.module.css";
const FILTERS: Filter[] = ["all", "active", "completed"];
export default function TodoFilter() {
  // One selector per value: each changes only when that value does
  const filter = useTodoStore((state) => state.filter);
  const setFilter = useTodoStore((state) => state.setFilter);
  return (
    <div className={styles.filters}>
      {FILTERS.map((name) => (
        <button
          key={name}
          className={styles.button}
          aria-pressed={filter === name}
          onClick={() => setFilter(name)}
        >
          {name[0].toUpperCase() + name.slice(1)}
        </button>
      ))}
    </div>
  );
}
