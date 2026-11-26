import { Link } from 'react-router-dom';
import Logo from '../common/Logo';

export default function AuthLayout({ title, subtitle, children, footer, side }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-slate-50">
      <div className="hidden lg:flex flex-col justify-between gradient-brand p-12 text-white relative overflow-hidden">
        <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <Link to="/" className="relative z-10">
          <Logo size="md" textClass="text-lg text-white" />
        </Link>
        <div className="relative z-10 max-w-md">
          <h2 className="text-3xl font-bold leading-snug">{side?.title || 'AI-powered care, wherever you are.'}</h2>
          <p className="mt-4 text-white/85">
            {side?.desc || 'Connect with certified doctors, get instant AI health guidance, and manage your prescriptions — all in one place.'}
          </p>
        </div>
        <p className="relative z-10 text-sm text-white/70">&copy; {new Date().getFullYear()} Farm2Pharma & TeleHealth AI</p>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md animate-fade-up">
          <div className="lg:hidden mb-8 flex justify-center">
            <Link to="/"><Logo size="md" /></Link>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-slate-500">{subtitle}</p>}
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-6 text-center text-sm text-slate-500">{footer}</div>}
        </div>
      </div>
    </div>
  );
}
