import { Link, useNavigate } from 'react-router-dom';
import { adminLogout } from '../services/api';

export default function AdminSidebar({ admin, setAdmin, active }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await adminLogout();
      setAdmin(null);
      navigate('/admin/login');
    } catch {}
  };

  const links = [
    { to: '/admin/dashboard', label: 'แดชบอร์ด', icon: '📊' },
    { to: '/admin/tables', label: 'จัดการโต๊ะ', icon: '🪑' },
    { to: '/admin/reservations', label: 'การจอง', icon: '📋' },
    { to: '/admin/users', label: 'ผู้ใช้', icon: '👥' },
    { to: '/admin/chat', label: 'แชท', icon: '💬' },
  ];

  return (
    <aside className="w-[240px] min-h-screen glass border-r border-white/[0.04] flex flex-col shrink-0 animate-slide-in-left">
      {/* Logo */}
      <div className="p-6 pb-4 border-b border-white/[0.04]">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-400 to-violet-600 flex items-center justify-center shadow-lg shadow-violet-500/25">
            <span className="text-[14px]">🔧</span>
          </div>
          <div>
            <h1 className="text-[14px] font-bold text-dark-50 leading-none">Admin Panel</h1>
            <p className="text-[10px] text-dark-600 mt-0.5">BBQ Grill House</p>
          </div>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 p-3 space-y-1 stagger-children">
        {links.map((link) => (
          <Link key={link.to} to={link.to}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-[13px] transition-all duration-300 group press-effect
              ${active === link.to
                ? 'bg-gradient-to-r from-violet-500/15 to-violet-600/10 text-violet-300 border border-violet-500/15 font-bold shadow-md shadow-violet-500/5'
                : 'text-dark-400 hover:text-dark-100 hover:bg-white/[0.03]'}`}>
            <span className="text-[16px] group-hover:scale-110 transition-transform duration-300">{link.icon}</span>
            <span>{link.label}</span>
          </Link>
        ))}
      </nav>

      {/* User info */}
      <div className="p-4 border-t border-white/[0.04]">
        <div className="flex items-center gap-2.5 mb-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-400 to-violet-600 flex items-center justify-center text-[11px] font-bold text-white shadow-md">
            {admin?.username?.charAt(0).toUpperCase() || 'A'}
          </div>
          <div>
            <p className="text-[12px] font-semibold text-dark-200">{admin?.username}</p>
            <p className="text-[10px] text-dark-600">Administrator</p>
          </div>
        </div>
        <button onClick={handleLogout}
          className="w-full text-[11px] text-red-400/60 hover:text-red-400 py-2 rounded-lg hover:bg-red-500/[0.04] transition-all duration-300 press-effect">
          ออกจากระบบ
        </button>
      </div>
    </aside>
  );
}
