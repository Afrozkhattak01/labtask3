import { averageRating } from '../lib/format';
import Stars from './Stars';

export default function RatingSummary({ reviews }) {
  const total = reviews.length;
  const average = averageRating(reviews);

  return (
    <>
      <div className="rating-number">
        {total ? average.toFixed(1) : '–'}
      </div>
      <Stars rating={average} className="fs-4" />
      <p className="muted">
        Based on {total} review{total === 1 ? '' : 's'}
      </p>

      <div>
        {[5, 4, 3, 2, 1].map((rating) => {
          const count = reviews.filter((r) => r.rating === rating).length;
          const percent = total ? Math.round((count / total) * 100) : 0;
          return (
            <div key={rating} className="rating-row">
              <span>{rating}★</span>
              <div className="rating-track">
                <div style={{ width: `${percent}%` }} />
              </div>
              <span>{percent}%</span>
            </div>
          );
        })}
      </div>
    </>
  );
}
