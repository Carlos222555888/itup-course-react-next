// # keeps the reviews sent and shows the form

"use client";
import { useState } from "react";
import ReviewForm, { type Review } from "./ReviewForm";
// Keeps the reviews sent in this visit; the form only reports a new one
export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  return (
    <section>
      <h2>Reviews</h2>
      <ul>
        {reviews.map((review, i) => (
          <li key={i}>
            {review.name}, {review.rating}/5: {review.comment}
          </li>
        ))}
      </ul>
      <ReviewForm
        onSubmit={(review) => setReviews((all) => [...all, review])}
      />
    </section>
  );
}
