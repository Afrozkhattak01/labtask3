import { NavLink, Outlet } from 'react-router';
import { useAuth } from '../context/AuthContext';

export default function AccountLayout() {
  const { user } = useAuth();

  return (
    <section className="wrap page account-grid">
      <nav className="account-nav" aria-label="Account">
        <NavLink className="nav-item-link" to="/orders">My orders</NavLink>
        <NavLink className="nav-item-link" to="/profile">Profile</NavLink>
        {user.role === 'admin' && (
          <>
            <NavLink className="nav-item-link" to="/admin" end>Manage products</NavLink>
            <NavLink className="nav-item-link" to="/admin/orders">All orders</NavLink>
          </>
        )}
      </nav>
      <div>
        <Outlet />
      </div>
    </section>
  );
}
