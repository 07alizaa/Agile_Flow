import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { LogOut, Layers, User, Bell } from 'lucide-react';
import { useState } from 'react';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogout = () => {
    setShowLogoutConfirm(true);
  };

  const confirmLogout = () => {
    setShowLogoutConfirm(false);
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="fixed top-0 left-0 right-0 h-20 bg-white/70 backdrop-blur-xl border-b border-brand-50 z-50 px-6 md:px-12 flex items-center justify-between">
      <Link to="/boards" className="flex items-center gap-2 group">
        <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-500/20 group-hover:scale-105 transition-transform">
          <Layers size={20} />
        </div>
        <span className="text-2xl font-black text-slate-900 tracking-tight font-display">
          AgileFlow
        </span>
      </Link>

      <div className="flex items-center gap-4 md:gap-8">
        <div className="hidden lg:flex items-center gap-6 text-sm font-bold text-slate-500 mr-4">
          <Link to="/boards" className="hover:text-brand-600 transition-colors">Workspace</Link>
          <a href="#" className="hover:text-brand-600 transition-colors">Analytics</a>
          <a href="#" className="hover:text-brand-600 transition-colors">Team</a>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-full transition-all">
            <Bell size={20} />
          </button>

          <div className="h-8 w-[1px] bg-slate-100 mx-1 hidden md:block"></div>

          <div className="flex items-center gap-3 pl-2">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-sm font-bold text-slate-800 leading-none">{user.username}</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Admin</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-100 to-pink-100 border-2 border-white flex items-center justify-center text-brand-600 font-bold shadow-soft">
              {user.username.charAt(0).toUpperCase()}
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-full transition-all ml-2"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Confirm Logout</h3>
            <p className="text-slate-600 text-sm">Are you sure you want to logout? You'll need to login again to access your boards.</p>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 px-4 py-2.5 rounded-lg border-2 border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={confirmLogout}
                className="flex-1 px-4 py-2.5 rounded-lg bg-gradient-to-r from-coral to-rose text-white font-semibold hover:shadow-lg hover:shadow-coral/30 transition-all"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
