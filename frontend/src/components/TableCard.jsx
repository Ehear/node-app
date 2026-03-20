export default function TableCard({ table, onSelect, selected, disabled }) {
  const statusText = { available: 'ว่าง', reserved: 'จองแล้ว', maintenance: 'ปิดปรับปรุง' };
  const zoneIcons = { Indoor: '🏠', Outdoor: '🌿', VIP: '👑', Main: '🍽️' };

  const currentStatus = table.current_status || table.status;
  const isAvailable = currentStatus === 'available';
  const isSelected = selected === table.id;

  return (
    <button
      onClick={() => isAvailable && !disabled && onSelect?.(table)}
      disabled={!isAvailable || disabled}
      className={`relative w-full text-left p-6 rounded-2xl border transition-all duration-500 group press-effect
        ${isSelected
          ? 'border-brand-500/40 bg-brand-500/[0.08] glow-orange scale-[1.02]'
          : isAvailable
            ? 'glass-card hover:border-brand-400/30 hover:bg-brand-500/[0.04] hover:scale-[1.01] cursor-pointer'
            : 'glass-card opacity-40 cursor-not-allowed border-white/[0.03]'
        }
      `}
    >
      {/* Zone + Status */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-[11px] px-2.5 py-1 rounded-full bg-white/[0.04] text-dark-400 border border-white/[0.04] font-medium">
          {zoneIcons[table.zone] || '🍽️'} {table.zone}
        </span>
        <span className={`text-[11px] px-2.5 py-1 rounded-full font-semibold
          ${isAvailable ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
            : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
          {statusText[currentStatus]}
        </span>
      </div>

      {/* Table number + info */}
      <div className="flex items-center gap-3.5 mb-4">
        <div className={`w-[52px] h-[52px] rounded-2xl flex items-center justify-center text-[18px] font-black transition-all duration-500
          ${isSelected
            ? 'bg-gradient-to-br from-brand-400 to-brand-700 text-dark-950 shadow-lg shadow-brand-500/30'
            : 'bg-white/[0.04] text-brand-400 group-hover:bg-brand-500/15'}`}>
          {table.table_number}
        </div>
        <div>
          <h3 className="font-bold text-dark-50 text-[15px]">โต๊ะ {table.table_number}</h3>
          <p className="text-[12px] text-dark-500">{table.description || 'Standard table'}</p>
        </div>
      </div>

      {/* Capacity */}
      <div className="flex items-center gap-2 text-[13px] text-dark-400">
        <svg className="w-4 h-4 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
        </svg>
        <span>รองรับ {table.capacity} คน</span>
      </div>

      {/* Selected check */}
      {isSelected && (
        <div className="absolute top-4 right-4 animate-scale-in">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/30">
            <svg className="w-4 h-4 text-dark-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
      )}
    </button>
  );
}
