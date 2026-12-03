// # loading, success, error and fallback states

"use client";
import { describeError } from "@/lib/error-messages";
import { useServiceStatus } from "@/hooks/useServiceStatus";
import type { ServiceStatus } from "@/lib/schemas";
import styles from "./Dashboard.module.css";
interface ServiceCardProps {
  service: string;
  name: string;
  force?: string | null;
}
const time = (ms: number) => new Date(ms).toLocaleTimeString();
function Metrics({ data }: { data: ServiceStatus }) {
  return (
    <dl className={styles.metrics}>
      {data.metrics.map((m) => (
        <div key={m.label}>
          <dt>{m.label}</dt>
          <dd>{m.value}</dd>
        </div>
      ))}
    </dl>
  );
}
export default function ServiceCard({
  service,
  name,
  force,
}: ServiceCardProps) {
  const { loading, state, attempt, reload } = useServiceStatus(service, force);
  if (loading || !state) {
    return (
      <article className={`${styles.card} ${styles.pending}`} aria-busy="true">
        <h2>{name}</h2>
        <p className={styles.muted}>
          {attempt > 0
            ? `Retrying (attempt ${attempt} of 3)...`
            : "Checking..."}
        </p>
      </article>
    );
  }
  if (state.status === "success") {
    return (
      <article className={`${styles.card} ${styles.ok}`}>
        <h2>{name}</h2>
        <p className={styles.badge}>{state.data.status}</p>
        <Metrics data={state.data} />
        <p className={styles.muted}>Updated {time(state.updatedAt)}</p>
      </article>
    );
  }
  const message = describeError(state.error);
  const { lastKnown } = state;
  const tone = lastKnown ? styles.warning : styles.error; // yellow: old data, red: none
  return (
    <article className={`${styles.card} ${tone}`} role="alert">
      <h2>{name}</h2>
      <p className={styles.badge}>{message.title}</p>
      <p>{message.message}</p>
      {attempt > 0 && (
        <p className={styles.muted}>Still failing after {attempt} retries.</p>
      )}
      {lastKnown ? (
        <>
          <p className={styles.muted}>
            Last known status from {time(lastKnown.savedAt)} - it may be
            outdated:
          </p>
          <Metrics data={lastKnown.data} />
        </>
      ) : (
        <p className={styles.muted}>Status unknown.</p>
      )}
      {message.canRetry && (
        <button className={styles.button} onClick={reload}>
          Try again
        </button>
      )}
    </article>
  );
}
