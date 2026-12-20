import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '../context/AuthContext';
import NotFoundPage from '../pages/NotFoundPage';

/** Guards the routes inside it. The server checks every request as well. */
export default function RequireLogin({ admin = false }) {
  const { user } = useAuth();
  const { pathname } = useLocation();

  if (!user) return <Navigate to="/login" replace state={{ from: pathname }} />;
  if (admin && user.role !== 'admin') return <NotFoundPage />;
  return <Outlet />;
}
