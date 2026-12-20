import { Link } from 'react-router';
import { money } from '../lib/format';
import AddToCartButton from './AddToCartButton';
import ProductImage from './ProductImage';
import Reveal from './Reveal';

/** A product introduced by one of its own customer reviews. */
export default function FeaturedProduct({ product, review }) {
  return (
    <section className="featured">
      <div className="wrap featured-grid">
        <Link to={`/products/${product.id}`} className="featured-image" tabIndex={-1} aria-hidden="true">
          <ProductImage product={product} />
        </Link>
        <Reveal className="featured-body">
          <h2 className="title-xl">{product.name}</h2>
          <blockquote className="featured-quote">
            “{review.review}”
            <footer>{review.reviewer}</footer>
          </blockquote>
          <div className="featured-buy">
            <span className="price">{money(product.price)}</span>
            <AddToCartButton product={product} className="button-gold" />
            <Link to={`/products/${product.id}`} className="text-link">View details</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
