import { Link } from 'react-router';
import CartItem from '../components/CartItem';
import SummaryRow from '../components/SummaryRow';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { money } from '../lib/format';

export default function CartPage() {
  const { lines, count, total } = useCart();
  const { loading } = useStore();

  if (loading) {
    return <p className="wrap page muted">Loading your cart…</p>;
  }

  return (
    <section className="wrap page">
      <h1 className="title-xl">Your cart</h1>
      <div className="cart-grid">
        {count ? (
          <ul className="cart-list">
            {lines.map(({ product, quantity }) => (
              <CartItem key={product.id} product={product} quantity={quantity} />
            ))}
          </ul>
        ) : (
          <div className="cart-empty">
            <p className="title-sm mb-4">Your cart is empty.</p>
            <Link to="/#products" className="button">Browse products</Link>
          </div>
        )}

        <aside className="summary">
          <h2 className="title-sm mb-4">Order summary</h2>
          <SummaryRow label="Items">{count}</SummaryRow>
          <SummaryRow label="Subtotal">{money(total)}</SummaryRow>
          <SummaryRow label="Shipping">Free</SummaryRow>
          <SummaryRow label="Total" className="summary-total mb-4">{money(total)}</SummaryRow>
          {count > 0 && (
            <Link to="/checkout" className="button button-gold w-100 mb-4">
              Go to checkout
            </Link>
          )}
          <Link to="/#products" className="text-link">Continue shopping</Link>
        </aside>
      </div>
    </section>
  );
}
