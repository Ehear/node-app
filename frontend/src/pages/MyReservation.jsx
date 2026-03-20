import { useState, useEffect } from 'react';
import { getReservations, updateReservation } from '../services/api';

export default function MyReservation() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchReservations(); }, []);

  const fetchReservations = async () => {
    try {
      const res = await getReservations();
      setReservations(res.data.reservations);
    } catch {}
    setLoading(false);
  };

  const handleCancel = async (id) => {
    if (!confirm('ต้องการยกเลิกการจองนี้?')) return;
    try {
      await updateReservation(id, 'cancelled');
      fetchReservations();
    } catch {}
  };

  const statusLabels = {
    pending: { text: 'รอยืนยัน', class: 'status-pending', icon: '⏳' },
    approved: { text: 'อนุมัติแล้ว', class: 'status-approved', icon: '✓' },
    rejected: { text: 'ถูกปฏิเสธ', class: 'status-rejected', icon: '✕' },
    completed: { text: 'เสร็จสิ้น', class: 'status-completed', icon: '★' },
    cancelled: { text: 'ยกเลิก', class: 'status-cancelled', icon: '—' },
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 border-[3px] border-brand-500/30 border-t-brand-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-5 py-10 animate-fade-in-up">
      <div className="mb-10">
        <h1 className="text-[32px] sm:text-[38px] font-black tracking-tight text-gradient mb-2">การจองของฉัน</h1>
        <p className="text-dark-500 text-[14px]">ดูและจัดการการจองทั้งหมด</p>
      </div>

      {reservations.length === 0 ? (
        <div className="glass-card rounded-3xl p-20 text-center animate-scale-in">
          <span className="text-[72px] block mb-5 opacity-20">📋</span>
          <h3 className="text-[20px] font-bold text-dark-300 mb-2">ยังไม่มีการจอง</h3>
          <p className="text-dark-600 text-[14px]">ไปจองโต๊ะเลย!</p>
        </div>
      ) : (
        <div className="space-y-3 stagger-children">
          {reservations.map((r) => (
            <div key={r.id} className="glass-card rounded-2xl p-6 hover-lift group">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  {/* Table badge */}
                  <div className="w-[56px] h-[56px] rounded-2xl bg-gradient-to-br from-brand-400/15 to-brand-700/15 border border-brand-500/15 flex items-center justify-center shrink-0">
                    <span className="text-[18px] font-black text-brand-400">{r.table_number}</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <h3 className="font-bold text-dark-50 text-[15px]">โต๊ะ {r.table_number}</h3>
                      <span className={`inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full font-semibold ${statusLabels[r.status]?.class}`}>
                        {statusLabels[r.status]?.icon} {statusLabels[r.status]?.text}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-dark-400">
                      <span className="flex items-center gap-1">📅 {r.date}</span>
                      <span className="flex items-center gap-1">🕐 {r.time}</span>
                      <span className="flex items-center gap-1">👥 {r.people} คน</span>
                      <span className="flex items-center gap-1">📍 {r.zone}</span>
                    </div>
                    {r.note && <p className="text-[11px] text-dark-600 mt-1">📝 {r.note}</p>}
                  </div>
                </div>

                {(r.status === 'pending' || r.status === 'approved') && (
                  <button onClick={() => handleCancel(r.id)}
                    className="px-5 py-2.5 rounded-xl text-[12px] font-semibold text-red-400 border border-red-500/15 hover:bg-red-500/[0.08] transition-all duration-300 press-effect self-end sm:self-auto opacity-0 group-hover:opacity-100">
                    ยกเลิก
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
