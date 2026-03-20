import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../services/api';

export default function Login({ setUser }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await login(form);
      setUser(res.data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'เกิดข้อผิดพลาด');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-5 relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(249,168,37,0.06)_0%,_transparent_50%)]"></div>
      <div className="absolute top-[30%] left-[40%] w-[400px] h-[400px] bg-brand-500/[0.05] rounded-full blur-[120px] animate-float"></div>

      <div className="relative w-full max-w-[420px] animate-fade-in-up">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2.5 press-effect">
            <span className="text-[36px]">🔥</span>
            <span className="text-[24px] font-black text-gradient tracking-tight">BBQ Grill</span>
          </Link>
        </div>

        <div className="glass-card rounded-3xl p-9">
          <h2 className="text-[24px] font-black text-dark-50 mb-1 tracking-tight">เข้าสู่ระบบ</h2>
          <p className="text-dark-500 text-[13px] mb-8">ยินดีต้อนรับกลับ! เข้าสู่ระบบเพื่อจองโต๊ะ</p>

          {error && (
            <div className="mb-5 p-4 rounded-2xl bg-red-500/[0.08] border border-red-500/[0.15] text-red-400 text-[13px] animate-scale-in">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[12px] font-semibold text-dark-400 mb-2 uppercase tracking-wider">Email</label>
              <input type="email" required value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-field" placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-dark-400 mb-2 uppercase tracking-wider">Password</label>
              <input type="password" required value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="input-field" placeholder="••••••••" />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full press-effect">
              {loading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
            </button>
          </form>

          <p className="text-center text-[13px] text-dark-500 mt-8">
            ยังไม่มีบัญชี?{' '}
            <Link to="/register" className="text-brand-400 hover:text-brand-300 font-semibold transition-colors">สมัครสมาชิก</Link>
          </p>
        </div>

        <p className="text-center text-[11px] text-dark-700 mt-5">
          <Link to="/admin/login" className="hover:text-dark-500 transition-colors duration-300">สำหรับแอดมิน →</Link>
        </p>
      </div>
    </div>
  );
}
