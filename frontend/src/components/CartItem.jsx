import { Link } from 'react-router';
import { useCart } from '../context/CartContext';
import { money } from '../lib/format';
import ProductImage from './ProductImage';
import QuantityInput from './QuantityInput';

export default function CartItem({ product, quantity }) {
  const { setQuantity, removeFromCart } = useCart();

  return (
    <li className="cart-item">
      <ProductImage product={product} />
      <div>
        <h2 className="title-sm">
          <Link to={`/products/${product.id}`} className="text-decoration-none">
            {product.name}
          </Link>
        </h2>
        <span className="muted">{money(product.price)} each</span>
        <div className="cart-item-controls">
          <QuantityInput
            value={quantity}
            onChange={(next) => setQuantity(product.id, next)}
            label={`Quantity of ${product.name}`}
          />
          <button
            type="button"
            className="text-link"
            aria-label={`Remove ${product.name}`}
            onClick={() => removeFromCart(product.id)}
          >
            Remove
          </button>
        </div>
      </div>
      <span className="price">{money(product.price * quantity)}</span>
    </li>
  );
}
