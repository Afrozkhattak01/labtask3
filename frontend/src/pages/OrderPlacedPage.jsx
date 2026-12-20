import { Link, Navigate, useLocation } from 'react-router';
import SplitPage from '../components/SplitPage';
import { useAuth } from '../context/AuthContext';
import { money } from '../lib/format';

export default function OrderPlacedPage() {
  const order = useLocation().state?.order;
  const { user } = useAuth();

  // Opened directly, without placing an order.
  if (!order) return <Navigate to="/" replace />;

  return (
    <SplitPage title="Order placed">
      <p className="mb-4">
        Thank you! Order #{order.id} for {money(order.total)} is saved. This is a
        demo, so nothing was charged or shipped.
      </p>
      <div className="hero-actions">
        <Link to="/#products" className="button">Keep shopping</Link>
        {user && <Link to="/orders" className="text-link">View my orders</Link>}
      </div>
    </SplitPage>
  );
}
