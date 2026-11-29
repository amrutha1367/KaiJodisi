import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Spinner } from '../components/ui/Feedback';

// Route guards are a USABILITY layer only: they keep people from seeing screens that are not theirs.
// They do NOT protect data. Anyone can edit frontend code in their browser, so the backend must
// check the session and role on every API request and answer 401/403 itself.

export const homeFor = (user) => (user?.role === 'admin' ? '/admin' : '/volunteer');

export function RequireRole({ role }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <div className="grid min-h-screen place-items-center"><Spinner label="Checking your session" /></div>;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (user.role !== role) return <Navigate to="/forbidden" replace />;
  return <Outlet />;
}

// Login/registration pages: signed-in users are sent to their own dashboard instead.
export function PublicOnly() {
  const { user, loading } = useAuth();
  if (loading) return <div className="grid min-h-screen place-items-center"><Spinner label="Loading" /></div>;
  if (user) return <Navigate to={homeFor(user)} replace />;
  return <Outlet />;
}
