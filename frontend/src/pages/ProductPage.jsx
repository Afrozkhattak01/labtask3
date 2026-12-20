import { useState } from 'react';
import { Link, useParams } from 'react-router';
import AddToCartButton from '../components/AddToCartButton';
import ProductGrid from '../components/ProductGrid';
import ProductImage from '../components/ProductImage';
import QuantityInput from '../components/QuantityInput';
import ReviewCard from '../components/ReviewCard';
import Stars from '../components/Stars';
import { useStore } from '../context/StoreContext';
import { averageRating, money } from '../lib/format';
import NotFoundPage from './NotFoundPage';

export default function ProductPage() {
  const { id } = useParams();
  const { products, loading, error } = useStore();
  const product = products.find((p) => String(p.id) === id);

  if (loading) {
    return <p className="wrap page muted">Loading product…</p>;
  }
  if (error) return null; // App already shows the message.
  if (!product) return <NotFoundPage />;

  // The key resets the quantity when moving between products.
  return <ProductDetails key={product.id} product={product} />;
}

function ProductDetails({ product }) {
  const { products, reviews } = useStore();
  const [quantity, setQuantity] = useState(1);

  const productReviews = reviews.filter((r) => r.productId === product.id);
  const others = products.filter((p) => p.id !== product.id);
  const related = [
    ...others.filter((p) => p.category === product.category),
    ...others.filter((p) => p.category !== product.category),
  ].slice(0, 3);

  return (
    <>
      <section className="wrap detail-grid">
        <div className="detail-image">
          <ProductImage product={product} />
        </div>
        <div className="detail-body">
          <h1 className="title-lg">{product.name}</h1>
          <div className="price">{money(product.price)}</div>
          {product.description && <p>{product.description}</p>}
          {productReviews.length > 0 && (
            <Stars rating={averageRating(productReviews)}>
              <span className="muted"> ({productReviews.length})</span>
            </Stars>
          )}
          <div className="detail-buy">
            <QuantityInput value={quantity} onChange={setQuantity} label="Quantity" />
            <AddToCartButton product={product} quantity={quantity} />
          </div>
          <dl className="detail-facts">
            <div>
              <dt>Collection</dt>
              <dd>
                <Link to={`/?category=${encodeURIComponent(product.category)}#products`}>
                  {product.category}
                </Link>
              </dd>
            </div>
            <div>
              <dt>Shipping</dt>
              <dd>Free on every order</dd>
            </div>
            <div>
              <dt>Returns</dt>
              <dd>Within 30 days</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="wrap section reviews-grid mt-0">
        <div>
          <h2 className="title-lg mb-4">What customers say</h2>
          <Link to="/reviews" className="text-link">Write a review</Link>
        </div>
        <div>
          {productReviews.length ? (
            productReviews.map((review) => <ReviewCard key={review.id} review={review} />)
          ) : (
            <p className="muted">No reviews yet. Yours could be the first.</p>
          )}
        </div>
      </section>

      {related.length > 0 && (
        <section className="wrap section pt-0">
          <h2 className="title-lg mb-5">Goes well with</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </>
  );
}
