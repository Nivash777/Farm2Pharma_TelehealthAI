import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function ProtectedRoute({ allowedRole }) {
  const { user, role, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-10 w-10 rounded-full border-4 border-brand-blue-200 border-t-brand-blue-600 animate-spin" />
      </div>
    );
  }

  if (!user || role !== allowedRole) {
    return <Navigate to={allowedRole === 'doctor' ? '/doctor/login' : '/login'} replace />;
  }

  return <Outlet />;
}
