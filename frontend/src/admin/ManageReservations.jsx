import { useState, useEffect } from 'react';
import { getReservations, updateReservation } from '../services/api';
import AdminSidebar from './AdminSidebar';

export default function ManageReservations({ admin, setAdmin }) {
  const [reservations, setReservations] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchReservations(); }, [filter]);
  const fetchReservations = async () => {
    try {
      const res = await getReservations(filter || undefined);
      setReservations(res.data.reservations);
    } catch {}
    setLoading(false);
  };

  const handleStatus = async (id, status) => {
    try { await updateReservation(id, status); fetchReservations(); } catch {}
  };

  const statusLabels = {
    pending: { text: 'รอยืนยัน', class: 'status-pending' },
    approved: { text: 'อนุมัติ', class: 'status-approved' },
    rejected: { text: 'ปฏิเสธ', class: 'status-rejected' },
    completed: { text: 'เสร็จสิ้น', class: 'status-completed' },
    cancelled: { text: 'ยกเลิก', class: 'status-cancelled' },
  };

  return (
    <div className="flex min-h-screen">
      <AdminSidebar admin={admin} setAdmin={setAdmin} active="/admin/reservations" />
      <main className="flex-1 p-8 lg:p-10 animate-fade-in-up">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-10 gap-4">
          <div>
            <h1 className="text-[28px] font-black text-dark-50 tracking-tight mb-1">การจอง</h1>
            <p className="text-dark-500 text-[13px]">จัดการและอนุมัติการจองทั้งหมด</p>
          </div>
          <div className="flex gap-2 stagger-children">
            {[
              { v: '', label: 'ทั้งหมด' },
              { v: 'pending', label: 'รอยืนยัน' },
              { v: 'approved', label: 'อนุมัติ' },
              { v: 'rejected', label: 'ปฏิเสธ' },
              { v: 'completed', label: 'เสร็จสิ้น' },
            ].map((f) => (
              <button key={f.v} onClick={() => setFilter(f.v)}
                className={`px-3.5 py-2 rounded-xl text-[11px] font-semibold transition-all duration-300 press-effect
                  ${filter === f.v
                    ? 'bg-gradient-to-r from-violet-500/15 to-violet-600/10 text-violet-300 border border-violet-500/20'
                    : 'glass-card text-dark-400 hover:text-dark-200'}`}>
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-10 h-10 border-[3px] border-violet-500/30 border-t-violet-500 rounded-full animate-spin"></div>
          </div>
        ) : reservations.length === 0 ? (
          <div className="glass-card rounded-3xl p-20 text-center">
            <span className="text-[72px] block mb-5 opacity-20">📋</span>
            <p className="text-dark-500 text-[14px]">ไม่มีการจอง</p>
          </div>
        ) : (
          <div className="space-y-3 stagger-children">
            {reservations.map((r) => (
              <div key={r.id} className="glass-card rounded-2xl p-6 hover-lift group">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-[56px] h-[56px] rounded-2xl bg-gradient-to-br from-brand-400/15 to-brand-700/15 border border-brand-500/15 flex items-center justify-center shrink-0">
                      <span className="text-[18px] font-black text-brand-400">{r.table_number}</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <h3 className="font-bold text-dark-50 text-[15px]">{r.user_name}</h3>
                        <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-semibold ${statusLabels[r.status]?.class}`}>
                          {statusLabels[r.status]?.text}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-dark-400">
                        <span>📅 {r.date}</span>
                        <span>🕐 {r.time}</span>
                        <span>👥 {r.people} คน</span>
                        <span>📍 {r.zone}</span>
                        <span>✉️ {r.user_email}</span>
                      </div>
                      {r.note && <p className="text-[11px] text-dark-600 mt-1">📝 {r.note}</p>}
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-2 shrink-0">
                    {r.status === 'pending' && (
                      <>
                        <button onClick={() => handleStatus(r.id, 'approved')}
                          className="px-4 py-2.5 rounded-xl text-[12px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/15 hover:bg-emerald-500/20 transition-all duration-300 press-effect">
                          ✓ อนุมัติ
                        </button>
                        <button onClick={() => handleStatus(r.id, 'rejected')}
                          className="px-4 py-2.5 rounded-xl text-[12px] font-semibold bg-red-500/10 text-red-400 border border-red-500/15 hover:bg-red-500/20 transition-all duration-300 press-effect">
                          ✕ ปฏิเสธ
                        </button>
                      </>
                    )}
                    {r.status === 'approved' && (
                      <button onClick={() => handleStatus(r.id, 'completed')}
                        className="px-4 py-2.5 rounded-xl text-[12px] font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/15 hover:bg-blue-500/20 transition-all duration-300 press-effect">
                        ★ เสร็จสิ้น
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
