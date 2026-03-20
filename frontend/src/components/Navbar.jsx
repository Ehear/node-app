import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../services/api';
import { useState } from 'react';

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
      navigate('/');
    } catch (err) {
      console.error(err);
    }
  };

  const navLinks = [
   { to: '/', label: 'หน้าแรก', icon: '🏠' },
    { to: '/reservation', label: 'จองโต๊ะ', icon: '🪑' },
    ...(user ? [
      { to: '/my-reservations', label: 'การจองของฉัน', icon: '📋' },
      { to: '/chat', label: 'แชท', icon: '💬' },
    ] : []),
  ];

  return (
    <nav className="glass sticky top-0 z-50 border-b border-white/[0.04] animate-slide-down">
      <div className="max-w-8xl mx-auto px-6 sm:px-10">
        <div className="flex items-center h-[72px]">
          {/* Logo — Left */}
          <div className="flex-1 flex items-center">
            <Link to="/" className="flex items-center gap-3 group press-effect">
              <span className="text-[30px] group-hover:scale-110 transition-transform duration-500 ease-out">🔥</span>
              <div className="flex flex-col">
                <span className="text-[18px] font-extrabold tracking-tight text-gradient leading-none">
                  BBQ Grill
                </span>
                <span className="text-[10px] font-medium text-dark-500 tracking-wide leading-none mt-0.5">
                  หมูกระทะจองโต๊ะ
                </span>
              </div>
            </Link>
          </div>
          {/* Desktop Nav — Center */}
          <div className="hidden md:flex items-center justify-center gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="flex items-center gap-5 px-5 py-2.5 rounded-2xl text-[15px] font-semibold text-dark-300 
              bg-white/[0.03] border border-white/[0.
              hover:text-white hover:bg-white/[0.08] hover:border-white/[0.10] hover:shadow-lg hover:shadow-black/10
              transition-all duration-300 press-effect"
              
              >
                <span className="text-[35px]  ">{link.icon}</span>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Auth / Profile — Right */}
          <div className="flex-1 flex items-center justify-end gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-gradient-to-r from-brand-500/[0.08] to-brand-700/[0.08] border border-brand-500/[0.15]">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-700 flex items-center justify-center text-[12px] font-bold text-dark-950 shadow-lg shadow-brand-500/20">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-[13px] text-brand-300 font-semibold">{user.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-[12px] text-dark-500 hover:text-red-400 rounded-xl hover:bg-red-500/[0.06] border border-transparent hover:border-red-500/[0.15] transition-all duration-300 press-effect"
                >
                  ออกจากระบบ
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="px-5 py-2.5 text-[13px] font-semibold text-dark-300 rounded-2xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.08] hover:text-white transition-all duration-300 press-effect">
                  เข้าสู่ระบบ
                </Link>
                <Link to="/register" className="btn-primary !py-2.5 !px-6 !text-[13px] !rounded-2xl press-effect">
                  สมัครสมาชิก
                </Link>
              </div>
            )}

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2.5 text-dark-400 hover:text-brand-400 rounded-xl hover:bg-white/5 transition-all press-effect"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu — Block Cards */}
        {mobileOpen && (
          <div className="md:hidden pb-5 pt-2 animate-slide-down space-y-2">
            {navLinks.map((link, i) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-white/[0.03] border border-white/[0.05] text-[14px] font-semibold text-dark-300 hover:text-white hover:bg-white/[0.08] transition-all animate-fade-in-up"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <span className="text-[16px]">{link.icon}</span>
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
