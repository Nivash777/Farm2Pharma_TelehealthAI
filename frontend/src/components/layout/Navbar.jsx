import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import Logo from '../common/Logo';
import Button from '../common/Button';
import { useAuth } from '../../context/AuthContext';

const links = [
  { to: '/', label: 'Home' },
  { to: '/#how-it-works', label: 'How It Works' },
  { to: '/#features', label: 'Features' },
  { to: '/#about', label: 'About' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();

  const dashboardPath = role === 'doctor' ? '/doctor/dashboard' : '/patient/dashboard';

  return (
    <header className="sticky top-0 z-50 glass shadow-sm">
      <nav className="container-app flex h-16 items-center justify-between">
        <Link to="/">
          <Logo size="sm" textClass="text-base hidden sm:inline" />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.to} href={l.to} className="text-sm font-medium text-slate-600 hover:text-brand-blue-700 transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <Button variant="secondary" onClick={() => navigate(dashboardPath)}>Dashboard</Button>
              <Button variant="primary" onClick={() => { logout(); navigate('/'); }}>Logout</Button>
            </>
          ) : (
            <>
              <Button variant="secondary" onClick={() => navigate('/doctor/login')}>Doctor Login</Button>
              <Button variant="primary" onClick={() => navigate('/login')}>Patient Login</Button>
            </>
          )}
        </div>

        <button className="md:hidden text-slate-700 text-2xl" onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden glass border-t border-slate-100 px-4 pb-4 animate-fade-in">
          <div className="flex flex-col gap-3 pt-3">
            {links.map((l) => (
              <a key={l.to} href={l.to} onClick={() => setOpen(false)} className="text-sm font-medium text-slate-600 py-1">
                {l.label}
              </a>
            ))}
            <div className="flex flex-col gap-2 pt-2">
              {user ? (
                <>
                  <Button variant="secondary" onClick={() => { setOpen(false); navigate(dashboardPath); }}>Dashboard</Button>
                  <Button variant="primary" onClick={() => { setOpen(false); logout(); navigate('/'); }}>Logout</Button>
                </>
              ) : (
                <>
                  <Button variant="secondary" onClick={() => { setOpen(false); navigate('/doctor/login'); }}>Doctor Login</Button>
                  <Button variant="primary" onClick={() => { setOpen(false); navigate('/login'); }}>Patient Login</Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
