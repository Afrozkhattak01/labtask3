import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { useSubmit } from '../lib/useSubmit';
import Field from './Field';
import FormError from './FormError';

export default function ReviewForm() {
  const { products, addReview } = useStore();
  const [sent, setSent] = useState(false);

  const { handleSubmit, error, busy } = useSubmit(async (fields, form) => {
    setSent(false);
    await addReview({
      reviewer: fields.reviewer,
      review: fields.review,
      rating: Number(fields.rating),
      productId: fields.productId ? Number(fields.productId) : undefined,
    });
    form.reset();
    setSent(true);
  });

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="title-sm mb-4">Write a review</h2>
      <Field className="mb-4" id="rev-name" label="Your name" name="reviewer" required minLength={2} maxLength={100} />
      <div className="mb-4">
        <label htmlFor="rev-product" className="form-label">Product</label>
        <select className="form-select" id="rev-product" name="productId">
          <option value="">The store in general</option>
          {products.map((product) => (
            <option key={product.id} value={product.id}>{product.name}</option>
          ))}
        </select>
      </div>
      <div className="mb-4">
        <label htmlFor="rev-rating" className="form-label">Rating</label>
        <select className="form-select" id="rev-rating" name="rating" required defaultValue="">
          <option value="" disabled>Choose a rating</option>
          <option value="5">5 stars</option>
          <option value="4">4 stars</option>
          <option value="3">3 stars</option>
          <option value="2">2 stars</option>
          <option value="1">1 star</option>
        </select>
      </div>
      <div className="mb-4">
        <label htmlFor="rev-text" className="form-label">Your review</label>
        <textarea className="form-control" id="rev-text" name="review" rows="3" required minLength={10} maxLength={2000} />
      </div>
      <FormError message={error} />
      {sent && (
        <div className="notice mb-4" role="status">
          Thanks! Your review is now live on the store.
        </div>
      )}
      <button type="submit" className="button" disabled={busy}>
        Submit review
      </button>
    </form>
  );
}
