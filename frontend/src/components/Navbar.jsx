import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, Plus, Shield } from 'lucide-react';
import useAuth from '../hooks/useAuth';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const onLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const showAdd = location.pathname !== '/add';

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="page-shell py-4 flex items-center justify-between gap-4">
        <Link to="/dashboard" className="flex items-center gap-3 text-white font-semibold text-lg">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-300">
            <Shield size={20} />
          </span>
          SnapVault
        </Link>

        <div className="flex items-center gap-3">
          {showAdd && (
            <Link
              to="/add"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30"
            >
              <Plus size={16} />
              Add Photo
            </Link>
          )}
          <ThemeToggle />
          <button
            onClick={onLogout}
            className="glass-panel inline-flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium text-white hover:bg-white/10"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;


