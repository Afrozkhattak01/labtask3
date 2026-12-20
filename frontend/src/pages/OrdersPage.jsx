import { Link } from 'react-router';
import FormError from '../components/FormError';
import OrderCard from '../components/OrderCard';
import { getMyOrders } from '../lib/api';
import { useOrders } from '../lib/useOrders';

export default function OrdersPage() {
  const { orders, error } = useOrders(getMyOrders);

  return (
    <>
      <h1 className="title-xl mb-5">My orders</h1>
      <FormError message={error} />
      {!orders && !error && <p className="muted">Loading your orders…</p>}
      {orders?.length === 0 && (
        <div className="cart-empty">
          <p className="title-sm mb-4">You haven't ordered anything yet.</p>
          <Link to="/#products" className="button">Browse products</Link>
        </div>
      )}
      {orders?.map((order) => <OrderCard key={order.id} order={order} />)}
    </>
  );
}
