import { useState, useEffect } from 'react';
import { getTables, createReservation } from '../services/api';
import TableCard from '../components/TableCard';

export default function Reservation({ user }) {
  const [step, setStep] = useState(1);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [people, setPeople] = useState(2);
  const [tables, setTables] = useState([]);
  const [selectedTable, setSelectedTable] = useState(null);
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const now = new Date();
    now.setDate(now.getDate());
    setDate(now.toISOString().split('T')[0]);
  }, []);

  const timeSlots = ['11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'];

  const fetchTables = async () => {
    setLoading(true);
    try {
      const res = await getTables(date);
      setTables(res.data.tables);
    } catch {}
    setLoading(false);
  };

  const handleNext1 = () => {
    if (!date || !time) { setError('กรุณาเลือกวันที่และเวลา'); return; }
    setError('');
    fetchTables();
    setStep(2);
  };

  const handleNext2 = () => {
    if (!selectedTable) { setError('กรุณาเลือกโต๊ะ'); return; }
    setError('');
    setStep(3);
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      await createReservation({
        table_id: selectedTable.id,
        date, time, people, note
      });
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.error || 'เกิดข้อผิดพลาด');
    }
    setLoading(false);
  };

  if (success) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-6">
        <div className="glass-card rounded-[32px] p-12 sm:p-16 text-center w-full max-w-xl animate-scale-in glow-orange">
          {/* Success icon */}
          <div className="w-24 h-24 rounded-[28px] bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center mx-auto mb-8 shadow-xl shadow-emerald-500/30 animate-float">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h2 className="text-[34px] sm:text-[40px] font-black text-dark-50 mb-4 tracking-tight">จองสำเร็จ!</h2>
          <p className="text-dark-400 text-[16px] mb-8 leading-relaxed">การจองของคุณได้รับการบันทึกเรียบร้อยแล้ว</p>

          {/* Reservation details */}
          <div className="grid grid-cols-3 gap-4 mb-10 max-w-sm mx-auto">
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.05]">
              <p className="text-[22px] font-black text-brand-400 mb-1">{selectedTable.table_number}</p>
              <p className="text-[11px] text-dark-500 font-semibold">โต๊ะ</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.05]">
              <p className="text-[16px] font-black text-dark-100 mb-1">{date.slice(5)}</p>
              <p className="text-[11px] text-dark-500 font-semibold">วันที่</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.05]">
              <p className="text-[18px] font-black text-dark-100 mb-1">{time}</p>
              <p className="text-[11px] text-dark-500 font-semibold">เวลา</p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/[0.08] border border-amber-500/[0.15] mb-10">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-breathe"></span>
            <span className="text-[13px] text-amber-400 font-semibold">รอการยืนยันจากร้าน</span>
          </div>

          <div>
            <a href="/my-reservations" className="btn-primary text-[16px] px-10 press-effect">
              ดูการจองของฉัน →
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-5 py-10 animate-fade-in-up">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-[32px] sm:text-[38px] font-black tracking-tight text-gradient mb-2">จองโต๊ะ</h1>
        <p className="text-dark-500 text-[14px]">เลือกวันเวลาและโต๊ะที่ต้องการ</p>
      </div>

      {/* Steps Indicator */}
      <div className="flex items-center gap-2 mb-10">
        {[
          { n: 1, label: 'วันเวลา' },
          { n: 2, label: 'เลือกโต๊ะ' },
          { n: 3, label: 'ยืนยัน' },
        ].map((s) => (
          <div key={s.n} className="flex items-center gap-2">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-[13px] font-bold transition-all duration-500
              ${step >= s.n
                ? 'bg-gradient-to-br from-brand-400 to-brand-700 text-dark-950 shadow-md shadow-brand-500/25'
                : 'bg-white/[0.04] text-dark-600'}`}>
              {step > s.n ? '✓' : s.n}
            </div>
            <span className={`hidden sm:block text-[12px] font-semibold transition-colors duration-300 ${step >= s.n ? 'text-dark-100' : 'text-dark-600'}`}>{s.label}</span>
            {s.n < 3 && <div className={`w-8 sm:w-12 h-[2px] rounded transition-colors duration-500 ${step > s.n ? 'bg-brand-500' : 'bg-white/[0.04]'}`}></div>}
          </div>
        ))}
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-2xl bg-red-500/[0.08] border border-red-500/[0.15] text-red-400 text-[13px] animate-scale-in">{error}</div>
      )}

      {/* Step 1: Date & Time */}
      {step === 1 && (
        <div className="glass-card rounded-3xl p-9 animate-fade-in-up">
          <div className="grid sm:grid-cols-2 gap-8">
            <div>
              <label className="block text-[12px] font-semibold text-dark-400 mb-3 uppercase tracking-wider">📅 วันที่</label>
              <input type="date" value={date} min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setDate(e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-dark-400 mb-3 uppercase tracking-wider">👥 จำนวนคน</label>
              <div className="flex items-center gap-4">
                <button onClick={() => setPeople(Math.max(1, people - 1))}
                  className="w-12 h-12 rounded-xl glass-card flex items-center justify-center font-bold text-dark-300 hover:bg-white/[0.06] transition-all press-effect">−</button>
                <span className="text-[28px] font-black text-dark-50 min-w-[48px] text-center">{people}</span>
                <button onClick={() => setPeople(Math.min(20, people + 1))}
                  className="w-12 h-12 rounded-xl glass-card flex items-center justify-center font-bold text-dark-300 hover:bg-white/[0.06] transition-all press-effect">+</button>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <label className="block text-[12px] font-semibold text-dark-400 mb-3 uppercase tracking-wider">🕐 เวลา</label>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5 stagger-children">
              {timeSlots.map((t) => (
                <button key={t} onClick={() => setTime(t)}
                  className={`py-3 rounded-xl text-[13px] font-semibold transition-all duration-300 press-effect
                    ${time === t
                      ? 'bg-gradient-to-r from-brand-500 to-brand-600 text-dark-950 shadow-lg shadow-brand-500/25'
                      : 'glass-card text-dark-300 hover:bg-white/[0.06]'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end mt-10">
            <button onClick={handleNext1} className="btn-primary press-effect">ถัดไป →</button>
          </div>
        </div>
      )}

      {/* Step 2: Select Table */}
      {step === 2 && (
        <div className="animate-fade-in-up">
          <div className="flex items-center justify-between mb-6">
            <p className="text-dark-400 text-[13px]">เลือกโต๊ะสำหรับ <span className="text-brand-400 font-bold">{date}</span> เวลา <span className="text-brand-400 font-bold">{time}</span></p>
            <button onClick={() => { setStep(1); setSelectedTable(null); }}
              className="text-[12px] text-dark-500 hover:text-dark-300 transition-colors press-effect">← กลับ</button>
          </div>
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-10 h-10 border-[3px] border-brand-500/30 border-t-brand-500 rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger-children">
              {tables.map((t) => (
                <TableCard key={t.id} table={t} selected={selectedTable?.id}
                  onSelect={() => setSelectedTable(t)} />
              ))}
            </div>
          )}
          <div className="flex justify-between mt-8">
            <button onClick={() => { setStep(1); setSelectedTable(null); }} className="btn-glass press-effect">← กลับ</button>
            <button onClick={handleNext2} disabled={!selectedTable} className="btn-primary press-effect">ถัดไป →</button>
          </div>
        </div>
      )}

      {/* Step 3: Confirm */}
      {step === 3 && selectedTable && (
        <div className="glass-card rounded-3xl p-9 animate-fade-in-up">
          <h3 className="text-[20px] font-black text-dark-50 mb-7 tracking-tight">ยืนยันการจอง</h3>

          <div className="grid sm:grid-cols-2 gap-5 mb-8">
            {[
              { label: 'โต๊ะ', value: selectedTable.table_number, icon: '🪑' },
              { label: 'โซน', value: selectedTable.zone, icon: '📍' },
              { label: 'วันที่', value: date, icon: '📅' },
              { label: 'เวลา', value: time, icon: '🕐' },
              { label: 'จำนวนคน', value: `${people} คน`, icon: '👥' },
              { label: 'รองรับสูงสุด', value: `${selectedTable.capacity} คน`, icon: '📊' },
            ].map((d, i) => (
              <div key={i} className="flex items-center gap-3.5 p-4 rounded-xl bg-white/[0.02] border border-white/[0.03]">
                <span className="text-[18px]">{d.icon}</span>
                <div>
                  <p className="text-[10px] text-dark-600 uppercase tracking-wider font-semibold">{d.label}</p>
                  <p className="text-[15px] text-dark-100 font-bold">{d.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mb-8">
            <label className="block text-[12px] font-semibold text-dark-400 mb-2 uppercase tracking-wider">📝 หมายเหตุ</label>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3}
              className="input-field !rounded-2xl resize-none" placeholder="เช่น ต้องการเก้าอี้เด็ก, เป็นงานวันเกิด"></textarea>
          </div>

          <div className="flex justify-between">
            <button onClick={() => setStep(2)} className="btn-glass press-effect">← กลับ</button>
            <button onClick={handleSubmit} disabled={loading} className="btn-primary press-effect">
              {loading ? 'กำลังจอง...' : '✓ ยืนยันการจอง'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
