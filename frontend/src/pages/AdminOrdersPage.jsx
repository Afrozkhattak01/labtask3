import FormError from '../components/FormError';
import OrderCard from '../components/OrderCard';
import { getAllOrders } from '../lib/api';
import { money } from '../lib/format';
import { useOrders } from '../lib/useOrders';

export default function AdminOrdersPage() {
  const { orders, error } = useOrders(getAllOrders);
  const revenue = orders?.reduce((sum, order) => sum + Number(order.total), 0);

  return (
    <>
      <h1 className="title-xl mb-4">All orders</h1>
      <FormError message={error} />
      {!orders && !error && <p className="muted">Loading orders…</p>}
      {orders && (
        <p className="muted mb-5">
          {orders.length} {orders.length === 1 ? 'order' : 'orders'}, {money(revenue)} in total
        </p>
      )}
      {orders?.map((order) => (
        <OrderCard key={order.id} order={order} showCustomer />
      ))}
    </>
  );
}
