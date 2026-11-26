import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import Logo from '../components/common/Logo';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 text-center px-6">
      <Logo size="lg" />
      <h1 className="text-6xl font-extrabold text-gradient-brand">404</h1>
      <p className="text-slate-500 max-w-sm">The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/" className="btn-primary"><FiArrowLeft /> Back to Home</Link>
    </div>
  );
}
