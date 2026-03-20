import { useState, useEffect } from 'react';
import { getMessages, sendMessage } from '../services/api';
import ChatBox from '../components/ChatBox';

export default function Chat({ user }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, []);

  const fetchMessages = async () => {
    try {
      const res = await getMessages();
      setMessages(res.data.messages);
    } catch {}
  };

  const handleSend = async (text) => {
    try {
      await sendMessage({ message: text });
      fetchMessages();
    } catch {}
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-fade-in">
      <h1 className="text-3xl font-bold mb-2">
        <span className="bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent">แชทกับร้าน</span>
      </h1>
      <p className="text-dark-400 mb-6">สอบถามข้อมูลหรือแจ้งปัญหา</p>

      <div className="glass rounded-2xl overflow-hidden" style={{ height: '65vh' }}>
        <ChatBox
          messages={messages}
          onSend={handleSend}
          currentUserId={user?.id}
          currentType="user"
        />
      </div>
    </div>
  );
}
