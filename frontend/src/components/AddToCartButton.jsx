import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';

export default function AddToCartButton({ product, quantity = 1, className = '' }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1400);
    return () => clearTimeout(timer);
  }, [added]);

  return (
    <button
      type="button"
      className={`button ${className}`}
      aria-label={added ? undefined : `Add ${product.name} to cart`}
      onClick={() => {
        addToCart(product.id, quantity);
        setAdded(true);
      }}
    >
      <span aria-live="polite">{added ? 'Added to cart' : 'Add to cart'}</span>
    </button>
  );
}
