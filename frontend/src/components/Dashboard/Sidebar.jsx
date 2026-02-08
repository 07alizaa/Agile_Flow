import { Link, useLocation } from 'react-router-dom';
import {
  LayoutGrid,
  Settings,
  LogOut,
  Plus,
  Home,
  Clock,
  Star,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export const Sidebar = ({ boards, onCreateBoard }) => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const menuItems = [
    { icon: Home, label: 'Home', path: '/boards' },
    { icon: Star, label: 'Starred', path: '#' },
    { icon: Clock, label: 'Recent', path: '#' },
  ];

  return (
    <aside className="bg-gradient-to-b from-cream/50 to-white border-r border-coral/10 w-64 flex flex-col h-screen">
      {/* Header */}
      <div className="p-6 border-b border-coral/10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-sunset to-coral rounded-xl flex items-center justify-center shadow-lg">
            <Sparkles className="text-white" size={20} />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent">Agile Flow</span>
        </div>
        <div className="flex items-center gap-3 p-3 bg-white/80 rounded-xl border border-coral/10">
          <div className="w-9 h-9 bg-gradient-to-br from-coral to-rose rounded-lg flex items-center justify-center text-white font-bold text-sm shadow">
            {user?.username?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="overflow-hidden flex-1">
            <h3 className="text-sm font-bold text-slate-900 truncate">{user?.username || 'User'}</h3>
            <p className="text-xs text-slate-500 truncate">{user?.email?.split('@')[0]}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        <nav className="space-y-1 mb-8">
          {menuItems.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${location.pathname === item.path
                  ? 'bg-gradient-to-r from-coral to-rose text-white shadow-lg shadow-coral/30'
                  : 'text-slate-600 hover:bg-white/80 hover:text-coral'
                }`}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="mb-4">
          <div className="flex items-center justify-between px-4 py-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Workspaces</span>
            {onCreateBoard && (
              <button onClick={onCreateBoard} className="p-1 text-coral hover:text-rose transition-colors">
                <Plus size={18} />
              </button>
            )}
          </div>
        </div>

        <div className="space-y-1">
          {boards?.slice(0, 10).map(board => (
            <Link
              key={board.id}
              to={`/boards/${board.id}`}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all ${location.pathname === `/boards/${board.id}`
                  ? 'bg-white text-coral font-semibold shadow-sm border border-coral/20'
                  : 'text-slate-600 hover:bg-white/60 hover:text-coral'
                }`}
            >
              <div className={`w-2 h-2 rounded-full ${location.pathname === `/boards/${board.id}` ? 'bg-gradient-to-r from-coral to-rose' : 'bg-slate-300'
                }`} />
              <span className="truncate">{board.name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-coral/10 space-y-2 bg-white/50">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-slate-600 hover:bg-white hover:text-coral transition-all font-semibold">
          <Settings size={20} />
          <span>Settings</span>
        </button>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-rose hover:bg-rose/10 transition-all font-semibold"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};
