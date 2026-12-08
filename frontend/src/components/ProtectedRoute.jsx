
import { Navigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function ProtectedRoute({ role, children }) {
  const { user, authLoading } = useApp();

  if (authLoading) {
    return (
      <div className="container page">
        <p>Memeriksa sesi akun...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    return (
      <Navigate
        to={user.role === 'EMPLOYER' ? '/employer' : '/dashboard'}
        replace
      />
    );
  }

  return children;
}
