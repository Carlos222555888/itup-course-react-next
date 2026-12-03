import ArticleList from "@/components/ArticleList";
import ReadingPreferences from "@/components/ReadingPreferences";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import { articles } from "@/lib/articles";
import styles from "./page.module.css";
// Server Component: no 'use client' and no hooks. The articles are in the HTML,
// and the interactive parts are Client Components inside it
export default function HomePage() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1>Reading Dashboard</h1>
        <ThemeSwitcher />
      </header>
      <ReadingPreferences />
      <ArticleList articles={articles} />
    </main>
  );
}
