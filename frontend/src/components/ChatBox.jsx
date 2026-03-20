import { useState, useEffect, useRef } from 'react';

export default function ChatBox({ messages, onSend, currentUserId, currentType }) {
  const [text, setText] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSend(text.trim());
    setText('');
  };

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-5 space-y-3">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-dark-600">
            <svg className="w-16 h-16 mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <p className="text-[13px]">ยังไม่มีข้อความ เริ่มสนทนาเลย!</p>
          </div>
        ) : (
          messages.map((msg, i) => {
            const isOwn = (currentType === 'user' && msg.sender_type === 'user' && String(msg.sender_id) === String(currentUserId))
              || (currentType === 'admin' && msg.sender_type === 'admin');
            return (
              <div key={msg.id || i} className={`flex ${isOwn ? 'justify-end' : 'justify-start'} animate-fade-in-up`} style={{animationDuration: '0.3s'}}>
                <div className={`max-w-[75%] rounded-[20px] px-4.5 py-3 ${
                  isOwn
                    ? 'bg-gradient-to-r from-brand-500 to-brand-600 text-dark-950 rounded-br-lg shadow-lg shadow-brand-500/15'
                    : 'glass-card rounded-bl-lg'
                }`}>
                  <p className="text-[11px] font-semibold mb-1 opacity-60">
                    {msg.sender_name || (msg.sender_type === 'admin' ? 'Admin' : 'User')}
                  </p>
                  <p className={`text-[14px] leading-relaxed ${isOwn ? '' : 'text-dark-100'}`}>{msg.message}</p>
                  <p className={`text-[10px] mt-1.5 ${isOwn ? 'text-dark-800/50' : 'text-dark-600'}`}>
                    {new Date(msg.created_at).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            );
          })
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-white/[0.04]">
        <div className="flex items-center gap-2.5">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="พิมพ์ข้อความ..."
            className="input-field !rounded-2xl"
          />
          <button type="submit" disabled={!text.trim()}
            className="btn-primary !p-3.5 !rounded-2xl disabled:opacity-20 disabled:cursor-not-allowed shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}
