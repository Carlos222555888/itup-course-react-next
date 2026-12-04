// # name, rating, comment, validation

"use client";
import { useState } from "react";
import styles from "./Catalog.module.css";
export interface Review {
  name: string;
  rating: number;
  comment: string;
}
interface Props {
  onSubmit: (review: Review) => void;
}
export default function ReviewForm({ onSubmit }: Props) {
  const [name, setName] = useState("");
  const [rating, setRating] = useState("5");
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!comment.trim()) {
      setError("Please write a comment.");
      return;
    }
    onSubmit({
      name: name.trim() || "Anonymous",
      rating: Number(rating),
      comment: comment.trim(),
    });
    setName("");
    setRating("5");
    setComment("");
    setError("");
  };
  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label htmlFor="name">Your name</label>
      <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
      <label htmlFor="rating">Rating</label>
      <select
        id="rating"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      >
        {[5, 4, 3, 2, 1].map((n) => (
          <option key={n} value={n}>
            {n} {n === 1 ? "star" : "stars"}
          </option>
        ))}
      </select>
      <label htmlFor="comment">Comment</label>
      <textarea
        id="comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      {error && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}
      <button className={styles.button} type="submit">
        Send review
      </button>
    </form>
  );
}
