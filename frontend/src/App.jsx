import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router';

import AccountLayout from './components/AccountLayout';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import RequireLogin from './components/RequireLogin';
import { useStore } from './context/StoreContext';
import AdminOrdersPage from './pages/AdminOrdersPage';
import AdminProductsPage from './pages/AdminProductsPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';
import OrderPlacedPage from './pages/OrderPlacedPage';
import OrdersPage from './pages/OrdersPage';
import ProductPage from './pages/ProductPage';
import ProfilePage from './pages/ProfilePage';
import ReviewsPage from './pages/ReviewsPage';
import SignupPage from './pages/SignupPage';

export default function App() {
  const { key, hash, pathname } = useLocation();
  const { error, loading } = useStore();

  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [key, hash]);

  // Go to the section named in the link (/#products), and again once the
  // products have loaded, because they push the sections further down.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [key, hash, loading]);

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main key={pathname} className="flex-fill page-enter">
        {error && (
          <div className="wrap pt-4">
            <div className="notice" role="alert">
              {error}
            </div>
          </div>
        )}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products/:id" element={<ProductPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-placed" element={<OrderPlacedPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route element={<RequireLogin />}>
            <Route element={<AccountLayout />}>
              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Route>
          </Route>
          <Route element={<RequireLogin admin />}>
            <Route element={<AccountLayout />}>
              <Route path="/admin" element={<AdminProductsPage />} />
              <Route path="/admin/orders" element={<AdminOrdersPage />} />
            </Route>
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
