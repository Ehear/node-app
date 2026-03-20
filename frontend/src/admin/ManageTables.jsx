import { useState, useEffect } from 'react';
import { getTables, createTable, deleteTable } from '../services/api';
import AdminSidebar from './AdminSidebar';

export default function ManageTables({ admin, setAdmin }) {
  const [tables, setTables] = useState([]);
  const [form, setForm] = useState({ table_number: '', capacity: 4, zone: 'Indoor', description: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchTables(); }, []);
  const fetchTables = async () => {
    try { const res = await getTables(); setTables(res.data.tables); } catch {}
    setLoading(false);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await createTable(form);
      setForm({ table_number: '', capacity: 4, zone: 'Indoor', description: '' });
      fetchTables();
    } catch {}
  };

  const handleDelete = async (id) => {
    if (!confirm('ต้องการลบโต๊ะนี้?')) return;
    try { await deleteTable(id); fetchTables(); } catch {}
  };

  return (
    <div className="flex min-h-screen">
      <AdminSidebar admin={admin} setAdmin={setAdmin} active="/admin/tables" />
      <main className="flex-1 p-8 lg:p-10 animate-fade-in-up">
        <div className="mb-10">
          <h1 className="text-[28px] font-black text-dark-50 tracking-tight mb-1">จัดการโต๊ะ</h1>
          <p className="text-dark-500 text-[13px]">เพิ่ม ดู และลบโต๊ะในระบบ</p>
        </div>

        {/* Add Table Form */}
        <div className="glass-card rounded-2xl p-7 mb-8">
          <h3 className="text-[15px] font-bold text-dark-100 mb-5">➕ เพิ่มโต๊ะใหม่</h3>
          <form onSubmit={handleCreate} className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
            <div>
              <label className="block text-[11px] font-semibold text-dark-500 mb-1.5 uppercase tracking-wider">หมายเลขโต๊ะ</label>
              <input type="text" required value={form.table_number}
                onChange={(e) => setForm({ ...form, table_number: e.target.value })}
                className="input-field" placeholder="A11" />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-dark-500 mb-1.5 uppercase tracking-wider">จำนวนที่นั่ง</label>
              <input type="number" min={1} required value={form.capacity}
                onChange={(e) => setForm({ ...form, capacity: +e.target.value })}
                className="input-field" />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-dark-500 mb-1.5 uppercase tracking-wider">โซน</label>
              <select value={form.zone} onChange={(e) => setForm({ ...form, zone: e.target.value })}
                className="input-field appearance-none">
                <option value="Indoor">Indoor</option>
                <option value="Outdoor">Outdoor</option>
                <option value="VIP">VIP</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-dark-500 mb-1.5 uppercase tracking-wider">รายละเอียด</label>
              <input type="text" value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="input-field" placeholder="ริมหน้าต่าง" />
            </div>
            <button type="submit" className="btn-primary !py-3.5 press-effect">เพิ่มโต๊ะ</button>
          </form>
        </div>

        {/* Table Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-10 h-10 border-[3px] border-brand-500/30 border-t-brand-500 rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 stagger-children">
            {tables.map((t) => (
              <div key={t.id} className="glass-card rounded-2xl p-6 hover-lift group">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-400/15 to-brand-700/15 border border-brand-500/15 flex items-center justify-center">
                    <span className="text-[16px] font-black text-brand-400">{t.table_number}</span>
                  </div>
                  <button onClick={() => handleDelete(t.id)}
                    className="opacity-0 group-hover:opacity-100 w-9 h-9 rounded-lg flex items-center justify-center text-red-400/50 hover:text-red-400 hover:bg-red-500/[0.08] transition-all duration-300 press-effect">
                    ✕
                  </button>
                </div>
                <h4 className="font-bold text-dark-100 text-[14px] mb-1">โต๊ะ {t.table_number}</h4>
                <p className="text-[12px] text-dark-500 mb-2">{t.description || '-'}</p>
                <div className="flex items-center gap-3 text-[11px] text-dark-500">
                  <span>👥 {t.capacity} คน</span>
                  <span>📍 {t.zone}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
