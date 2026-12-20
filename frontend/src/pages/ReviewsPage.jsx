import RatingSummary from '../components/RatingSummary';
import Reveal from '../components/Reveal';
import ReviewCard from '../components/ReviewCard';
import ReviewForm from '../components/ReviewForm';
import { useStore } from '../context/StoreContext';

export default function ReviewsPage() {
  const { reviews } = useStore();

  return (
    <section className="wrap page">
      <h1 className="title-xl">What customers say</h1>
      <div className="reviews-grid">
        <div>
          <RatingSummary reviews={reviews} />
          <hr className="my-5" />
          <ReviewForm />
        </div>
        <div>
          {reviews.map((review) => (
            <Reveal key={review.id}>
              <ReviewCard review={review} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
