import type { CityWeather } from "@/lib/weather";
import styles from "./Dashboard.module.css";
interface WeatherCardProps {
  weather: CityWeather;
  onRemove: () => void;
}
export default function WeatherCard({ weather, onRemove }: WeatherCardProps) {
  return (
    <article className={styles.card}>
      <header className={styles.cardHeader}>
        <h2>{weather.city}</h2>
        <button
          className={styles.remove}
          onClick={onRemove}
          aria-label={`Remove ${weather.city}`}
        >
          x
        </button>
      </header>
      <p className={styles.muted}>{weather.country}</p>
      <p className={styles.temperature}>{weather.temperature}ºC</p>
      <p>{weather.condition}</p>
      <p className={styles.muted}>
        Humidity {weather.humidity}% Â· Wind {weather.windSpeed} km/h
      </p>
      <p className={styles.muted}>
        Measured {weather.observedAt.slice(11)} local time
      </p>
    </article>
  );
}
