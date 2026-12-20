import { formatDate, money } from '../lib/format';

export default function OrderCard({ order, showCustomer = false }) {
  return (
    <article className="order">
      <header className="order-head">
        <h2 className="title-sm">Order #{order.id}</h2>
        <time className="muted" dateTime={order.createdAt}>
          {formatDate(order.createdAt)}
        </time>
        <span className="price">{money(order.total)}</span>
      </header>
      <ul className="order-items">
        {order.items.map((item) => (
          <li key={item.id}>
            <span>{item.productName} × {item.quantity}</span>
            <span>{money(item.unitPrice * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <p className="muted mb-0">
        {showCustomer && (
          <>
            {order.name}, {order.email}, {order.phone}
            <br />
          </>
        )}
        Ships to {order.address}, {order.city} {order.zip}, {order.country}
      </p>
    </article>
  );
}
