import { Suspense } from "react";
import Dashboard from "@/components/Dashboard";
import styles from "./page.module.css";
export default function Home() {
  return (
    <main className={styles.main}>
      <h1>System status</h1>
      <p className={styles.muted}>Four mock services that fail now and then.</p>
      <Suspense fallback={<p>Loading dashboard...</p>}>
        <Dashboard />
      </Suspense>
    </main>
  );
}
