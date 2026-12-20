import { useStore } from '../context/StoreContext';
import ProductCard from './ProductCard';
import Reveal from './Reveal';

export default function ProductGrid({ products }) {
  const { reviews } = useStore();

  return (
    <div className="product-grid">
      {products.map((product) => (
        <Reveal key={product.id}>
          <ProductCard
            product={product}
            reviews={reviews.filter((r) => r.productId === product.id)}
          />
        </Reveal>
      ))}
    </div>
  );
}
