import { useState, useEffect, useCallback } from 'react';
import { getChatMessages, sendChatMessage, getChatList } from '../services/api';
import ChatBox from '../components/ChatBox';
import AdminSidebar from './AdminSidebar';

export default function AdminChat({ admin, setAdmin }) {
  const [chatList, setChatList] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    fetchChatList();
    const interval = setInterval(fetchChatList, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (selectedUser) {
      fetchMessages();
      const interval = setInterval(fetchMessages, 3000);
      return () => clearInterval(interval);
    }
  }, [selectedUser]);

  const fetchChatList = async () => {
    try { const res = await getChatList(); setChatList(res.data.chats || []); } catch {}
  };

  const fetchMessages = useCallback(async () => {
    if (!selectedUser) return;
    try { const res = await getChatMessages(selectedUser.user_id); setMessages(res.data.messages || []); } catch {}
  }, [selectedUser]);

  const handleSend = async (text) => {
    try {
      await sendChatMessage(text, selectedUser.user_id);
      fetchMessages();
    } catch {}
  };

  return (
    <div className="flex min-h-screen">
      <AdminSidebar admin={admin} setAdmin={setAdmin} active="/admin/chat" />
      <main className="flex-1 flex animate-fade-in">
        {/* Chat List */}
        <div className="w-[280px] border-r border-white/[0.04] flex flex-col shrink-0">
          <div className="p-5 border-b border-white/[0.04]">
            <h2 className="text-[16px] font-bold text-dark-100">แชท</h2>
            <p className="text-[11px] text-dark-600">สนทนากับผู้ใช้</p>
          </div>
          <div className="flex-1 overflow-y-auto">
            {chatList.length === 0 ? (
              <p className="text-center text-dark-700 text-[12px] py-10">ยังไม่มีข้อความ</p>
            ) : (
              <div className="stagger-children">
                {chatList.map((c) => (
                  <button key={c.user_id} onClick={() => setSelectedUser(c)}
                    className={`w-full text-left px-5 py-4 flex items-center gap-3 transition-all duration-300 press-effect border-b border-white/[0.02]
                      ${selectedUser?.user_id === c.user_id ? 'bg-violet-500/[0.08] border-l-2 border-l-violet-400' : 'hover:bg-white/[0.02]'}`}>
                    <div className="relative shrink-0">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-400/20 to-brand-700/20 flex items-center justify-center text-[13px] font-bold text-brand-400">
                        {c.user_name?.charAt(0).toUpperCase()}
                      </div>
                      {c.unread_count > 0 && (
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center animate-scale-in shadow-md">
                          {c.unread_count}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-dark-100 truncate">{c.user_name}</p>
                      <p className="text-[11px] text-dark-600 truncate">{c.last_message || 'ยังไม่มีข้อความ'}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {selectedUser ? (
            <>
              <div className="px-6 py-4 border-b border-white/[0.04] flex items-center gap-3 animate-slide-down">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-400/20 to-brand-700/20 flex items-center justify-center text-[12px] font-bold text-brand-400">
                  {selectedUser.user_name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-[14px] font-bold text-dark-100">{selectedUser.user_name}</p>
                  <p className="text-[11px] text-dark-600">กำลังสนทนา</p>
                </div>
              </div>
              <div className="flex-1">
                <ChatBox messages={messages} onSend={handleSend} currentType="admin" />
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-dark-700">
              <div className="text-center">
                <span className="text-[64px] block mb-4 opacity-20">💬</span>
                <p className="text-[14px]">เลือกผู้ใช้เพื่อเริ่มสนทนา</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
