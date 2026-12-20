import { Link, useSearchParams } from 'react-router';
import Collections from '../components/Collections';
import FeaturedProduct from '../components/FeaturedProduct';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import PromoBanner from '../components/PromoBanner';
import { useStore } from '../context/StoreContext';

export default function HomePage() {
  const { products, reviews, loading } = useStore();
  const [searchParams] = useSearchParams();

  const categories = [...new Set(products.map((p) => p.category))];
  // An unknown category in the URL shows everything.
  const category = categories.find((c) => c === searchParams.get('category'));
  const shown = category
    ? products.filter((p) => p.category === category)
    : products;

  // Feature the product with the newest five-star review.
  const featuredReview = reviews.find((r) => r.rating === 5 && r.product);
  const featured = products.find((p) => p.id === featuredReview?.productId);

  return (
    <>
      <Hero />
      {featured && <FeaturedProduct product={featured} review={featuredReview} />}
      {products.length > 0 && <Collections products={products} />}

      <section id="products" className="wrap section pt-5">
        <div className="products-head">
          <h2 className="title-xl">{category ?? 'The collection'}</h2>
          {categories.length > 1 && (
            <nav className="filters" aria-label="Filter by collection">
              <Link
                to="/#products"
                className={`nav-item-link ${category ? '' : 'active'}`}
                aria-current={category ? undefined : 'true'}
              >
                All
              </Link>
              {categories.map((c) => (
                <Link
                  key={c}
                  to={`/?category=${encodeURIComponent(c)}#products`}
                  className={`nav-item-link ${c === category ? 'active' : ''}`}
                  aria-current={c === category ? 'true' : undefined}
                >
                  {c}
                </Link>
              ))}
            </nav>
          )}
        </div>
        {loading && <p className="muted">Loading products…</p>}
        <ProductGrid products={shown} />
      </section>

      <PromoBanner />
    </>
  );
}
