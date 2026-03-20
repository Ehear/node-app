import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { adminLogin } from '../services/api';

export default function AdminLogin({ setAdmin }) {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await adminLogin(form);
      setAdmin(res.data.admin);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'เกิดข้อผิดพลาด');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-5 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(139,92,246,0.08)_0%,_transparent_50%)]"></div>
      <div className="absolute top-[30%] left-[45%] w-[400px] h-[400px] bg-violet-500/[0.06] rounded-full blur-[120px] animate-float"></div>

      <div className="relative w-full max-w-[420px] animate-fade-in-up">
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-400 to-violet-600 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-violet-500/30">
            <span className="text-[28px]">🔧</span>
          </div>
          <h1 className="text-[22px] font-black text-dark-50 tracking-tight">Admin Panel</h1>
          <p className="text-dark-600 text-[12px] mt-1">BBQ Grill House</p>
        </div>

        <div className="glass-card rounded-3xl p-9 border-violet-500/[0.08]">
          {error && (
            <div className="mb-5 p-4 rounded-2xl bg-red-500/[0.08] border border-red-500/[0.15] text-red-400 text-[13px] animate-scale-in">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[12px] font-semibold text-dark-400 mb-2 uppercase tracking-wider">Username</label>
              <input type="text" required value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                className="input-field focus:!border-violet-500/50 focus:!shadow-[0_0_0_3px_rgba(139,92,246,0.1)]" placeholder="admin" />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-dark-400 mb-2 uppercase tracking-wider">Password</label>
              <input type="password" required value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="input-field focus:!border-violet-500/50 focus:!shadow-[0_0_0_3px_rgba(139,92,246,0.1)]" placeholder="••••••••" />
            </div>
            <button type="submit" disabled={loading}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-500 to-violet-600 text-white font-bold text-[14px] hover:shadow-lg hover:shadow-violet-500/25 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-40 press-effect">
              {loading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
            </button>
          </form>
        </div>

        <p className="text-center text-[11px] text-dark-700 mt-5">
          <Link to="/login" className="hover:text-dark-500 transition-colors">← กลับหน้า User Login</Link>
        </p>
      </div>
    </div>
  );
}
