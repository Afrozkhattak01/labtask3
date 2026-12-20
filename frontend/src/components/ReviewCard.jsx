import Stars from './Stars';

export default function ReviewCard({ review }) {
  return (
    <article className="review">
      <blockquote>{review.review}</blockquote>
      <div className="review-meta">
        <span>
          {review.reviewer}
          <span className="muted"> on {review.product?.name ?? 'the store'}</span>
        </span>
        <Stars rating={review.rating} />
      </div>
    </article>
  );
}
