import { Link } from 'react-router-dom';

export default function Home({ user }) {
  return (
    <div>
      {/* ===== HERO ===== */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        {/* Ambient background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(249,168,37,0.08)_0%,_transparent_60%)]"></div>
          <div className="absolute top-32 left-[20%] w-[500px] h-[500px] bg-brand-500/[0.06] rounded-full blur-[150px] animate-float"></div>
          <div className="absolute bottom-20 right-[15%] w-[400px] h-[400px] bg-brand-700/[0.05] rounded-full blur-[120px] animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-[60%] left-[60%] w-[300px] h-[300px] bg-orange-500/[0.03] rounded-full blur-[100px] animate-float" style={{animationDelay: '4s'}}></div>
        </div>

        <div className="relative max-w-5xl mx-auto px-5 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-brand-500/[0.08] border border-brand-500/[0.12] mb-10 animate-fade-in-up">
            <span className="w-2 h-2 bg-brand-400 rounded-full animate-breathe"></span>
            <span className="text-[13px] text-brand-400/90 font-semibold tracking-wide">เปิดให้บริการทุกวัน 11:00 – 22:00</span>
          </div>

          {/* Title */}
          <h1 className="text-[52px] sm:text-[68px] md:text-[82px] font-black leading-[0.95] tracking-tighter mb-7 animate-fade-in-up" style={{animationDelay:'0.1s'}}>
            <span className="text-dark-100">หมูกระทะ</span>
            <br />
            <span className="text-gradient-warm">BBQ Grill House</span>
          </h1>

          {/* Subtitle */}
          <p className="text-[17px] sm:text-[19px] text-dark-400 max-w-xl mx-auto mb-12 leading-relaxed font-light animate-fade-in-up" style={{animationDelay:'0.2s'}}>
            สัมผัสประสบการณ์หมูกระทะพรีเมียม
            <br className="hidden sm:block" />
            วัตถุดิบชั้นเยี่ยม จองโต๊ะง่ายๆ ได้ที่นี่
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{animationDelay:'0.3s'}}>
            <Link to="/reservation" className="btn-primary text-[16px] animate-pulse-glow press-effect">
              🔥 จองโต๊ะเลย
            </Link>
            {!user && (
              <Link to="/register" className="btn-glass text-[16px] press-effect">
                สมัครสมาชิก
              </Link>
            )}
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#09090b] to-transparent"></div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="min-h-screen flex items-center justify-center py-20 px-8 sm:px-10">
  <div className="max-w-7xl mx-auto w-full">
          <div className="text-center mb-18">
            <h2 className="text-[36px] sm:text-[52px] font-black tracking-tight text-gradient mb-3">ทำไมต้องเลือกเรา</h2>
            <p className="text-dark-500 text-[18px]">ประสบการณ์ที่ไม่เหมือนใคร</p>
          </div>  

          <div className="grid md:grid-cols-3 gap-8 stagger-children">
            {[
              { icon: '🥩', title: 'วัตถุดิบพรีเมียม', desc: 'เนื้อสดใหม่ทุกวัน คัดสรรจากฟาร์มชั้นนำ พร้อมเมนูหมักสูตรพิเศษ' },
              { icon: '🎉', title: 'บรรยากาศดี', desc: 'ตกแต่งสไตล์โมเดิร์น มีทั้งโซน Indoor, Outdoor และ VIP ส่วนตัว' },
              { icon: '📱', title: 'จองง่าย', desc: 'จองโต๊ะออนไลน์ได้ตลอด 24 ชม. เลือกโซน เลือกเวลา สะดวกสบาย' },
            ].map((f, i) => (
              <div key={i} className="glass-card rounded-3xl p-10 text-center hover-lift group cursor-default">
                <span className="text-[48px] block mb-5 group-hover:scale-110 transition-transform duration-500 ease-out">{f.icon}</span>
                <h3 className="text-[20px] font-bold text-dark-50 mb-2.5 tracking-tight">{f.title}</h3>
                <p className="text-dark-400 leading-relaxed text-[15px] max-w-[2  40px] mx-auto">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== MENU ===== */}
     <section className="min-h-screen flex items-center justify-center py-20 px-6 sm:px-10 relative">
  <div className="relative max-w-5xl mx-auto w-full">
          <div className="text-center mb-16">
            <h2 className="text-[36px] sm:text-[42px] font-black tracking-tight text-gradient mb-3">เมนูแนะนำ</h2>
            <p className="text-dark-500 text-[15px]">บุฟเฟ่ต์หมูกระทะ พร้อมเครื่องเคียงจัดเต็ม</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 stagger-children">
            {[
              { name: 'หมูสไลซ์พรีเมียม', emoji: '🥓' },
              { name: 'เนื้อวากิว A5', emoji: '🥩' },
              { name: 'ซีฟู้ดรวม', emoji: '🦐' },
              { name: 'ผักสดรวม', emoji: '🥬' },
            ].map((item, i) => (
              <div key={i} className="glass-card rounded-2xl p-8 text-center hover-lift group cursor-default">
                <span className="text-[56px] block mb-4 group-hover:scale-125 transition-transform duration-700 ease-out">{item.emoji}</span>
                <h4 className="font-bold text-dark-100 text-[15px] mb-1">{item.name}</h4>
                <p className="text-[12px] text-brand-400/80 font-semibold">รวมในบุฟเฟ่ต์</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRICING ===== */}
      <section className="min-h-screen flex items-center justify-center py-20 px-6 sm:px-10">
  <div className="max-w-2xl mx-auto w-full">
          <div className="text-center mb-16">
            <h2 className="text-[36px] sm:text-[42px] font-black tracking-tight text-gradient mb-3">แพ็คเกจ</h2>
            <p className="text-dark-500 text-[15px]">เลือกแพ็คเกจที่ตอบโจทย์คุณ</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 stagger-children">
            {/* Standard */}
            <div className="glass-card rounded-3xl p-10 hover-lift cursor-default">
              <span className="inline-block text-[12px] font-bold text-dark-400 bg-white/[0.06] px-3.5 py-1 rounded-full mb-5 tracking-wider uppercase">Standard</span>
              <div className="text-[48px] font-black text-dark-50 mb-1 tracking-tight">฿299 <span className="text-[18px] font-normal text-dark-500">/คน</span></div>
              <p className="text-dark-500 text-[14px] mb-7">บุฟเฟ่ต์เนื้อ-หมูกระทะ</p>
              <ul className="space-y-3 text-[13px] text-dark-300">
                {['หมูสไลซ์หลากหลาย', 'ผักสดรวม', 'น้ำจิ้มสูตรพิเศษ 5 แบบ', 'ข้าวสวยไม่จำกัด', 'เครื่องดื่ม 1 แก้ว'].map((t, i) => (
                  <li key={i} className="flex items-center gap-2.5"><span className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 text-[10px]">✓</span> {t}</li>
                ))}
              </ul>
            </div>

            {/* Premium */}
            <div className="relative glass-card rounded-3xl p-10 hover-lift cursor-default border-brand-500/20 glow-orange">
              <div className="absolute -top-3.5 right-7 px-4 py-1 bg-gradient-to-r from-brand-500 to-brand-700 text-dark-950 text-[11px] font-extrabold rounded-full shadow-lg shadow-brand-500/30 tracking-wide uppercase">แนะนำ</div>
              <span className="inline-block text-[12px] font-bold text-brand-400 bg-brand-500/[0.08] px-3.5 py-1 rounded-full mb-5 tracking-wider uppercase">Premium</span>
              <div className="text-[48px] font-black text-dark-50 mb-1 tracking-tight">฿499 <span className="text-[18px] font-normal text-dark-500">/คน</span></div>
              <p className="text-dark-500 text-[14px] mb-7">บุฟเฟ่ต์พรีเมียม + ซีฟู้ด</p>
              <ul className="space-y-3 text-[13px] text-dark-300">
                {['ทุกอย่างใน Standard', 'เนื้อวากิว A5', 'ซีฟู้ดพรีเมียม', 'กุ้งแม่น้ำ ปูอลาสก้า', 'เครื่องดื่มไม่จำกัด', 'ไอศกรีม Häagen-Dazs'].map((t, i) => (
                  <li key={i} className="flex items-center gap-2.5"><span className="w-5 h-5 rounded-full bg-brand-500/10 flex items-center justify-center text-brand-400 text-[10px]">✓</span> {t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
     <section className="min-h-screen flex items-center justify-center py-20 px-6 sm:px-10">
  <div className="max-w-3xl mx-auto w-full text-center glass-card rounded-[32px] p-14 sm:p-20 glow-orange relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(249,168,37,0.08)_0%,_transparent_60%)]"></div>
          <div className="relative">
            <h2 className="text-[28px] sm:text-[36px] font-black text-dark-50 mb-6 tracking-tight leading-snug">พร้อมมาฟินกับ<br className="hidden sm:block" />หมูกระทะแล้วหรือยัง?</h2>
            <p className="text-dark-400 mb-10 text-[15px] leading-relaxed">จองโต๊ะเลยวันนี้ รับส่วนลด 10%<br className="hidden sm:block" />สำหรับสมาชิกใหม่</p>
            <Link to="/reservation" className="btn-primary text-[16px] press-effect">
              จองโต๊ะตอนนี้ →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-white/[0.04] py-10 px-6 sm:px-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-[13px] text-dark-600">
          <div className="flex items-center gap-2">
            <span className="text-lg">🔥</span>
            <span className="font-medium">BBQ Grill House © 2026</span>
          </div>
          <div className="flex gap-8">
            <span>📍 Bangkok, Thailand</span>
            <span>📞 02-xxx-xxxx</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
