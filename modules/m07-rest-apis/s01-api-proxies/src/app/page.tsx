import Dashboard from "@/components/Dashboard";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <h1>Weather dashboard</h1>
      <p className={styles.muted}>
        Data from Open-Meteo, through our own API routes.
      </p>
      <Dashboard initialCities={["Lisbon", "London", "Tokyo"]} />
    </main>
  );
}
