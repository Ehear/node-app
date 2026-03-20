import { useState, useEffect } from 'react';
import { getUsers } from '../services/api';
import AdminSidebar from './AdminSidebar';

export default function ManageUsers({ admin, setAdmin }) {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try { const res = await getUsers(); setUsers(res.data.users); } catch {}
      setLoading(false);
    })();
  }, []);

  const filtered = users.filter((u) =>
    u.name?.toLowerCase().includes(search.toLowerCase()) || u.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen">
      <AdminSidebar admin={admin} setAdmin={setAdmin} active="/admin/users" />
      <main className="flex-1 p-8 lg:p-10 animate-fade-in-up">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-10 gap-4">
          <div>
            <h1 className="text-[28px] font-black text-dark-50 tracking-tight mb-1">ผู้ใช้</h1>
            <p className="text-dark-500 text-[13px]">รายชื่อสมาชิกทั้งหมดในระบบ</p>
          </div>
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            className="input-field !w-auto !max-w-[260px]" placeholder="🔍 ค้นหา..." />
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-10 h-10 border-[3px] border-violet-500/30 border-t-violet-500 rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="divide-y divide-white/[0.03] stagger-children">
              {filtered.length === 0 ? (
                <p className="text-center text-dark-600 py-12 text-[13px]">ไม่พบผู้ใช้</p>
              ) : filtered.map((u) => (
                <div key={u.id} className="px-6 py-5 flex items-center justify-between hover:bg-white/[0.015] transition-colors duration-300">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-400/20 to-brand-700/20 flex items-center justify-center text-[14px] font-bold text-brand-400 shrink-0">
                      {u.name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-[14px] font-semibold text-dark-100">{u.name}</p>
                      <p className="text-[12px] text-dark-500">{u.email}</p>
                    </div>
                  </div>
                  <div className="text-right hidden sm:block">
                    <p className="text-[12px] text-dark-500">{u.phone || '-'}</p>
                    <p className="text-[10px] text-dark-700">สมัคร: {new Date(u.created_at).toLocaleDateString('th-TH')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
