import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../services/api';

export default function Register({ setUser }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) { setError('Password ต้องมีอย่างน้อย 6 ตัวอักษร'); return; }
    setLoading(true);
    try {
      const res = await register(form);
      setUser(res.data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'เกิดข้อผิดพลาด');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-5 py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(249,168,37,0.06)_0%,_transparent_50%)]"></div>
      <div className="absolute top-[25%] right-[30%] w-[350px] h-[350px] bg-brand-600/[0.05] rounded-full blur-[120px] animate-float"></div>

      <div className="relative w-full max-w-[420px] animate-fade-in-up">
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2.5 press-effect">
            <span className="text-[36px]">🔥</span>
            <span className="text-[24px] font-black text-gradient tracking-tight">BBQ Grill</span>
          </Link>
        </div>

        <div className="glass-card rounded-3xl p-9">
          <h2 className="text-[24px] font-black text-dark-50 mb-1 tracking-tight">สมัครสมาชิก</h2>
          <p className="text-dark-500 text-[13px] mb-8">สร้างบัญชีเพื่อจองโต๊ะและรับสิทธิพิเศษ</p>

          {error && (
            <div className="mb-5 p-4 rounded-2xl bg-red-500/[0.08] border border-red-500/[0.15] text-red-400 text-[13px] animate-scale-in">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[12px] font-semibold text-dark-400 mb-2 uppercase tracking-wider">ชื่อ</label>
              <input type="text" required value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-field" placeholder="ชื่อของคุณ" />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-dark-400 mb-2 uppercase tracking-wider">Email</label>
              <input type="email" required value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-field" placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-dark-400 mb-2 uppercase tracking-wider">เบอร์โทร</label>
              <input type="tel" value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="input-field" placeholder="08x-xxx-xxxx" />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-dark-400 mb-2 uppercase tracking-wider">Password</label>
              <input type="password" required value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="input-field" placeholder="อย่างน้อย 6 ตัวอักษร" />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full press-effect">
              {loading ? 'กำลังสมัคร...' : 'สมัครสมาชิก'}
            </button>
          </form>

          <p className="text-center text-[13px] text-dark-500 mt-8">
            มีบัญชีแล้ว?{' '}
            <Link to="/login" className="text-brand-400 hover:text-brand-300 font-semibold transition-colors">เข้าสู่ระบบ</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
