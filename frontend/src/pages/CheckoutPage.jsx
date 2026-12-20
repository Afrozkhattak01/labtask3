import { Link, useNavigate } from 'react-router';
import Field from '../components/Field';
import FormError from '../components/FormError';
import SummaryRow from '../components/SummaryRow';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { createOrder } from '../lib/api';
import { money } from '../lib/format';
import { useSubmit } from '../lib/useSubmit';

export default function CheckoutPage() {
  const { user, token, clearSession } = useAuth();
  const { lines, count, total, clearCart } = useCart();
  const navigate = useNavigate();

  // The card fields have no name, so they are never part of `customer`.
  const { handleSubmit, error, busy } = useSubmit(async (customer) => {
    const items = lines.map(({ product, quantity }) => ({
      productId: product.id,
      quantity,
    }));

    let order;
    try {
      order = await createOrder({ ...customer, items }, token);
    } catch (e) {
      if (e.status !== 401) throw e;
      clearSession();
      throw new Error(
        'Your session has expired. Log in again, or submit once more as a guest.',
      );
    }
    clearCart();
    navigate('/order-placed', { replace: true, state: { order } });
  });

  return (
    <section className="wrap page">
      <h1 className="title-xl">Checkout</h1>
      <div className="checkout-grid">
        <form onSubmit={handleSubmit}>
          <fieldset>
            <legend>Contact</legend>
            <div className="row g-4">
              <Field className="col-md-6" id="co-name" label="Full name" name="name" autoComplete="name" required minLength={2} maxLength={100} defaultValue={user?.name} />
              <Field className="col-md-6" id="co-email" label="Email" name="email" type="email" autoComplete="email" required defaultValue={user?.email} />
              <Field className="col-md-6" id="co-phone" label="Phone" name="phone" type="tel" autoComplete="tel" required pattern="[0-9+ \-]{7,15}" />
            </div>
          </fieldset>
          <fieldset>
            <legend>Shipping address</legend>
            <div className="row g-4">
              <Field className="col-12" id="co-address" label="Street address" name="address" autoComplete="street-address" required maxLength={255} />
              <Field className="col-md-5" id="co-city" label="City" name="city" autoComplete="address-level2" required maxLength={100} />
              <div className="col-md-4">
                <label htmlFor="co-country" className="form-label">Country</label>
                <select className="form-select" id="co-country" name="country" required defaultValue="">
                  <option value="" disabled>Choose</option>
                  <option>Pakistan</option>
                  <option>United Arab Emirates</option>
                  <option>United Kingdom</option>
                  <option>United States</option>
                </select>
              </div>
              <Field className="col-md-3" id="co-zip" label="Postal code" name="zip" autoComplete="postal-code" required pattern="[0-9A-Za-z \-]{3,10}" />
            </div>
          </fieldset>
          <fieldset>
            <legend>Payment</legend>
            <p className="muted">
              Demo only: card details are checked for format and never sent anywhere.
            </p>
            <div className="row g-4">
              <Field className="col-12" id="co-card" label="Card number" inputMode="numeric" autoComplete="cc-number" placeholder="1234 5678 9012 3456" required pattern="[0-9 ]{13,19}" />
              <Field className="col-6" id="co-exp" label="Expiry (MM/YY)" autoComplete="cc-exp" placeholder="08/28" required pattern="(0[1-9]|1[0-2])\/[0-9]{2}" />
              <Field className="col-6" id="co-cvc" label="CVC" inputMode="numeric" autoComplete="cc-csc" required pattern="[0-9]{3,4}" />
            </div>
          </fieldset>
          <div className="form-check mb-4">
            <input className="form-check-input" type="checkbox" id="co-terms" required />
            <label className="form-check-label" htmlFor="co-terms">
              I agree to the terms and return policy
            </label>
          </div>

          <FormError message={error} />
          <button type="submit" className="button w-100" disabled={busy || !count}>
            Place order · {money(total)}
          </button>
        </form>

        <aside className="summary">
          <h2 className="title-sm mb-4">Your order</h2>
          {lines.map(({ product, quantity }) => (
            <SummaryRow key={product.id} label={`${product.name} × ${quantity}`}>
              {money(product.price * quantity)}
            </SummaryRow>
          ))}
          {!count && <p>No items yet</p>}
          <SummaryRow label="Shipping">Free</SummaryRow>
          <SummaryRow label="Total" className="summary-total mb-4">{money(total)}</SummaryRow>
          <Link to="/cart" className="text-link">Edit cart</Link>
        </aside>
      </div>
    </section>
  );
}
