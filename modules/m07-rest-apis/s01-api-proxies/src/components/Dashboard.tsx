//# client: cities, states, cards

"use client";
import { useState } from "react";
import { useDashboard } from "@/hooks/useDashboard";
import { getErrorMessage } from "@/lib/error-messages";
import WeatherCard from "./WeatherCard";
import styles from "./Dashboard.module.css";
const MAX_CITIES = 6;
export default function Dashboard({
  initialCities,
}: {
  initialCities: string[];
}) {
  const [cities, setCities] = useState(initialCities);
  const { data, error, isLoading, isValidating, mutate } = useDashboard(cities);
  function addCity(formData: FormData) {
    const city = String(formData.get("city") ?? "").trim();
    if (!city || cities.length >= MAX_CITIES) return;
    if (cities.some((c) => c.toLowerCase() === city.toLowerCase())) return;
    setCities([...cities, city]);
  }
  function removeCity(name: string) {
    setCities(cities.filter((c) => c.toLowerCase() !== name.toLowerCase()));
  }
  // Newest server fetch among the cards: shows that polling brings fresh data
  const lastFetch = data?.cities
    .map((c) => c.fetchedAt)
    .sort()
    .at(-1);
  return (
    <section className={styles.dashboard}>
      <form action={addCity} className={styles.toolbar}>
        <input
          name="city"
          placeholder="Add a city"
          maxLength={60}
          aria-label="City"
        />
        <button type="submit" disabled={cities.length >= MAX_CITIES}>
          Add
        </button>
        <button type="button" onClick={() => mutate()}>
          Refresh now
        </button>
        <span className={styles.muted} aria-live="polite">
          {isValidating
            ? "Refreshing..."
            : lastFetch
              ? `Updated ${new Date(lastFetch).toLocaleTimeString()}`
              : ""}
        </span>
      </form>
      {/* First load: skeleton cards */}
      {isLoading && !data && (
        <div className={styles.grid}>
          {cities.map((c) => (
            <div
              key={c}
              className={`${styles.card} ${styles.skeleton}`}
              aria-label={`Loading ${c}`}
            />
          ))}
        </div>
      )}
      {/* Error with nothing to show, or a failed refresh on top of older data */}
      {error &&
        (() => {
          const { title, message, canRetry } = getErrorMessage(error);
          return (
            <div role="alert" className={styles.error}>
              <strong>{title}</strong> {message}
              {data && " Showing the last data received."}
              {canRetry && <button onClick={() => mutate()}>Try again</button>}
            </div>
          );
        })()}
      {data && (
        <>
          <div className={styles.grid}>
            {data.cities.map((weather) => (
              <WeatherCard
                key={weather.city}
                weather={weather}
                onRemove={() => removeCity(weather.city)}
              />
            ))}
          </div>
          {data.failed.length > 0 && (
            <ul className={styles.failed}>
              {data.failed.map((f) => (
                <li key={f.city}>
                  {f.city}: {f.reason}{" "}
                  <button onClick={() => removeCity(f.city)}>Remove</button>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
