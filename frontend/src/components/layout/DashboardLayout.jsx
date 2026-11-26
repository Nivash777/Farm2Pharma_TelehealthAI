import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiLogOut } from 'react-icons/fi';
import Logo from '../common/Logo';
import { useAuth } from '../../context/AuthContext';

export default function DashboardLayout({ links, roleLabel }) {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const NavItems = () => (
    <nav className="flex flex-col gap-1">
      {links.map((l) => (
        <NavLink
          key={l.to}
          to={l.to}
          end={l.end}
          onClick={() => setOpen(false)}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
              isActive
                ? 'gradient-brand text-white shadow-md'
                : 'text-slate-600 hover:bg-brand-blue-50 hover:text-brand-blue-700'
            }`
          }
        >
          <l.icon className="h-5 w-5 shrink-0" />
          {l.label}
        </NavLink>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-72 shrink-0 border-r border-slate-100 bg-white p-5">
        <Logo size="sm" textClass="text-sm" />
        <div className="mt-8 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
          <div className="h-10 w-10 rounded-full gradient-brand flex items-center justify-center text-white font-bold">
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-800 truncate">{user?.name || 'Guest'}</p>
            <p className="text-xs text-slate-400">{roleLabel}</p>
          </div>
        </div>
        <div className="mt-6 flex-1">
          <NavItems />
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
        >
          <FiLogOut className="h-5 w-5" /> Logout
        </button>
      </aside>

      {/* Mobile */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-between bg-white border-b border-slate-100 px-4 h-16">
        <Logo size="sm" textClass="text-sm" />
        <button onClick={() => setOpen(true)} className="text-2xl text-slate-700"><FiMenu /></button>
      </div>
      {open && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/40 animate-fade-in" onClick={() => setOpen(false)}>
          <aside className="w-72 h-full bg-white p-5 flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <Logo size="sm" textClass="text-sm" />
              <button onClick={() => setOpen(false)} className="text-2xl text-slate-500"><FiX /></button>
            </div>
            <div className="mt-6 flex-1"><NavItems /></div>
            <button onClick={handleLogout} className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-500 hover:bg-red-50">
              <FiLogOut className="h-5 w-5" /> Logout
            </button>
          </aside>
        </div>
      )}

      <main className="flex-1 min-w-0 pt-20 lg:pt-0">
        <div className="container-app py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
