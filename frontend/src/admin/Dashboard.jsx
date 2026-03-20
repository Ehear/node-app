import { useState, useEffect } from 'react';
import { getDashboard } from '../services/api';
import AdminSidebar from './AdminSidebar';

export default function Dashboard({ admin, setAdmin }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchDashboard(); }, []);
  const fetchDashboard = async () => {
    try { const res = await getDashboard(); setData(res.data.dashboard); } catch {}
    setLoading(false);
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
      <AdminSidebar admin={admin} setAdmin={setAdmin} active="/admin/dashboard" />
      <main className="flex-1 p-8 lg:p-10 animate-fade-in-up">
        <div className="mb-10">
          <h1 className="text-[28px] font-black text-dark-50 tracking-tight mb-1">แดชบอร์ด</h1>
          <p className="text-dark-500 text-[13px]">ภาพรวมระบบจองโต๊ะ</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="w-10 h-10 border-[3px] border-brand-500/30 border-t-brand-500 rounded-full animate-spin"></div>
          </div>
        ) : data && (
          <>
            {/* Stats Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 stagger-children">
              {[
                { label: 'ผู้ใช้ทั้งหมด', value: data.total_users, icon: '👥', gradient: 'from-blue-400 to-blue-600' },
                { label: 'โต๊ะว่าง', value: `${data.available_tables}/${data.total_tables}`, icon: '🪑', gradient: 'from-emerald-400 to-emerald-600' },
                { label: 'รอยืนยัน', value: data.pending_reservations, icon: '⏳', gradient: 'from-amber-400 to-amber-600', alert: data.pending_reservations > 0 },
                { label: 'จองวันนี้', value: data.today_reservations, icon: '📅', gradient: 'from-purple-400 to-purple-600' },
              ].map((s, i) => (
                <div key={i} className="glass-card rounded-2xl p-6 hover-lift cursor-default relative overflow-hidden">
                  <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${s.gradient} opacity-[0.04] rounded-full blur-2xl translate-x-8 -translate-y-8`}></div>
                  <div className="relative">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[24px]">{s.icon}</span>
                      {s.alert && <span className="w-2.5 h-2.5 bg-amber-400 rounded-full animate-breathe"></span>}
                    </div>
                    <p className={`text-[36px] font-black tracking-tight bg-gradient-to-r ${s.gradient} bg-clip-text text-transparent`}>{s.value}</p>
                    <p className="text-[12px] text-dark-500 mt-1 font-medium">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Secondary stats */}
            <div className="grid sm:grid-cols-3 gap-4 mb-8 stagger-children">
              {[
                { icon: '✓', label: 'จองที่อนุมัติ', value: data.approved_reservations, color: 'emerald' },
                { icon: '📊', label: 'จองทั้งหมด', value: data.total_reservations, color: 'brand' },
                { icon: '💬', label: 'ข้อความใหม่', value: data.unread_messages, color: 'purple' },
              ].map((s, i) => (
                <div key={i} className="glass-card rounded-xl p-5 flex items-center gap-4 hover-lift cursor-default">
                  <div className={`w-11 h-11 rounded-xl bg-${s.color}-500/10 flex items-center justify-center text-${s.color}-400 text-[16px] shrink-0`}>{s.icon}</div>
                  <div>
                    <p className="text-[22px] font-black text-dark-50">{s.value}</p>
                    <p className="text-[11px] text-dark-500 font-medium">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Reservations */}
            <div className="glass-card rounded-2xl overflow-hidden">
              <div className="px-6 py-5 border-b border-white/[0.04]">
                <h3 className="font-bold text-dark-100 text-[15px]">การจองล่าสุด</h3>
              </div>
              <div className="divide-y divide-white/[0.03]">
                {!data.recent_reservations?.length ? (
                  <p className="text-center text-dark-600 py-12 text-[13px]">ยังไม่มีการจอง</p>
                ) : data.recent_reservations.map((r) => (
                  <div key={r.id} className="px-6 py-4 flex items-center justify-between hover:bg-white/[0.015] transition-colors duration-300">
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center text-[13px] font-bold text-brand-400">{r.table_number}</div>
                      <div>
                        <p className="text-[13px] font-semibold text-dark-100">{r.user_name}</p>
                        <p className="text-[11px] text-dark-500">{r.date} {r.time}</p>
                      </div>
                    </div>
                    <span className={`text-[11px] px-2.5 py-1 rounded-full font-semibold ${statusLabels[r.status]?.class}`}>
                      {statusLabels[r.status]?.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
