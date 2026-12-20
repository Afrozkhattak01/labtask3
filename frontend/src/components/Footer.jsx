import { Link } from 'react-router';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <p className="title-lg" style={{ fontFamily: 'var(--display)' }}>
            For people who make their first cup before they check their phone.
          </p>
          <nav className="footer-links" aria-label="Store">
            <Link className="nav-item-link" to="/#products">Shop</Link>
            <Link className="nav-item-link" to="/#collections">Collections</Link>
            <Link className="nav-item-link" to="/reviews">Reviews</Link>
          </nav>
          <nav className="footer-links" aria-label="Account">
            <Link className="nav-item-link" to="/cart">Cart</Link>
            <Link className="nav-item-link" to="/login">Log in</Link>
            <Link className="nav-item-link" to="/signup">Sign up</Link>
          </nav>
        </div>
        <div className="footer-wordmark" aria-hidden="true">Brew &amp; Bean</div>
        <div className="footer-base">
          <span>© 2026 Brew &amp; Bean</span>
          <span>Built with React, NestJS &amp; PostgreSQL</span>
        </div>
      </div>
    </footer>
  );
}
