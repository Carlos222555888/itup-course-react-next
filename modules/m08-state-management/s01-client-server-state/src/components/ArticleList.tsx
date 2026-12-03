// # Client Component: the list, with expand/collapse (UI state)

"use client";
import { useState } from "react";
import type { Article } from "@/lib/articles";
import styles from "./Dashboard.module.css";
// Receives the articles from the Server Component as a prop - no fetching here
export default function ArticleList({ articles }: { articles: Article[] }) {
  // UI state: which articles are open. Temporary, so no localStorage
  const [expanded, setExpanded] = useState<Set<number>>(new Set());
  const toggle = (id: number) =>
    setExpanded((current) => {
      const next = new Set(current); // a new Set, so React sees the change
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  return (
    <ul className={styles.list}>
      {articles.map((article) => {
        const isOpen = expanded.has(article.id);
        return (
          <li key={article.id} className={styles.article}>
            <button
              className={styles.title}
              aria-expanded={isOpen}
              onClick={() => toggle(article.id)}
            >
              {article.title}
            </button>
            <p className={styles.meta}>
              {article.author} Â· {article.readTime}
            </p>
            <p>{isOpen ? article.content : article.excerpt}</p>
          </li>
        );
      })}
    </ul>
  );
}
