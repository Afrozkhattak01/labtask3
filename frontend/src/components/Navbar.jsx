import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { count } = useCart();
  const close = () => setOpen(false);

  return (
    <>
      <div className="announcement">
        Free shipping on every order, with 30-day returns
      </div>
      <header
        className="site-nav"
        onKeyDown={(event) => event.key === 'Escape' && close()}
      >
        <nav className="wrap site-nav-bar" aria-label="Main">
          <div className="site-nav-group">
            <button
              type="button"
              className="menu-toggle"
              aria-label="Menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(!open)}
            >
              <span />
              <span />
            </button>
            <Link className="nav-item-link desktop-only" to="/#products">Shop</Link>
            <Link className="nav-item-link desktop-only" to="/#collections">Collections</Link>
            <NavLink className="nav-item-link desktop-only" to="/reviews">Reviews</NavLink>
          </div>

          <Link className="wordmark" to="/" onClick={close}>Brew &amp; Bean</Link>

          <div className="site-nav-group">
            {user ? (
              <>
                <NavLink className="nav-item-link desktop-only" to="/orders">Hi, {user.name.split(' ')[0]}</NavLink>
                <button type="button" className="nav-item-link desktop-only" onClick={logout}>
                  Log out
                </button>
              </>
            ) : (
              <>
                <NavLink className="nav-item-link desktop-only" to="/login">Log in</NavLink>
                <NavLink className="nav-item-link desktop-only" to="/signup">Sign up</NavLink>
              </>
            )}
            <NavLink className="nav-item-link" to="/cart" onClick={close}>
              Cart<span className="cart-count">{count}</span>
            </NavLink>
          </div>
        </nav>

        <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`}>
          <Link className="mobile-menu-link" to="/#products" onClick={close}>Shop</Link>
          <Link className="mobile-menu-link" to="/#collections" onClick={close}>Collections</Link>
          <Link className="mobile-menu-link" to="/reviews" onClick={close}>Reviews</Link>
          <div className="mobile-menu-account">
            {user ? (
              <>
                <Link className="text-link" to="/orders" onClick={close}>My account</Link>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => {
                    logout();
                    close();
                  }}
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link className="text-link" to="/login" onClick={close}>Log in</Link>
                <Link className="text-link" to="/signup" onClick={close}>Sign up</Link>
              </>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
