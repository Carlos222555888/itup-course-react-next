// # the four cards

"use client";
import { useSearchParams } from "next/navigation";
import ServiceCard from "./ServiceCard";
import styles from "./Dashboard.module.css";
const SERVICES = [
  { id: "database", name: "Database" },
  { id: "api-gateway", name: "API Gateway" },
  { id: "cache", name: "Cache" },
  { id: "storage", name: "Storage" },
];
export default function Dashboard() {
  // Testing aid: /?force=503 forces that scenario on every card
  const force = useSearchParams().get("force");
  return (
    <div className={styles.grid}>
      {SERVICES.map((s) => (
        <ServiceCard key={s.id} service={s.id} name={s.name} force={force} />
      ))}
    </div>
  );
}
