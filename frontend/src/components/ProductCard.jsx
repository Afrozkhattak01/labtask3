import { Link } from 'react-router';
import { averageRating, money } from '../lib/format';
import AddToCartButton from './AddToCartButton';
import ProductImage from './ProductImage';
import Stars from './Stars';

export default function ProductCard({ product, reviews }) {
  const url = `/products/${product.id}`;

  return (
    <article className="product-card">
      <Link to={url} className="product-card-image" tabIndex={-1} aria-hidden="true">
        <ProductImage product={product} />
      </Link>
      <div className="product-card-head">
        <h3>
          <Link to={url}>{product.name}</Link>
        </h3>
        <span className="price">{money(product.price)}</span>
      </div>
      <p className="muted">{product.description ?? product.category}</p>
      <div className="product-card-rating">
        {reviews.length ? (
          <Stars rating={averageRating(reviews)}>
            <span className="muted"> ({reviews.length})</span>
          </Stars>
        ) : (
          <span className="muted">No reviews yet</span>
        )}
      </div>
      <AddToCartButton product={product} className="button-outline" />
    </article>
  );
}
