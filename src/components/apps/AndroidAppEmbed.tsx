import React, { useState } from 'react';
import { MessageCircle, Youtube, Instagram, Music, Camera, Phone, MessageSquare, Send, Heart, ThumbsUp, Search, Play, Pause } from 'lucide-react';

interface AndroidAppEmbedProps {
  appId: string;
}

export const AndroidAppEmbed: React.FC<AndroidAppEmbedProps> = ({ appId }) => {
  const [chatMsg, setChatMsg] = useState('');
  const [messages, setMessages] = useState([
    { sender: 'Android Bot', text: 'Welcome to Windows 11 Pro Android Subsystem!', time: '10:00 AM' }
  ]);

  if (appId === 'whatsapp' || appId === 'messages') {
    return (
      <div className="flex-1 flex flex-col bg-slate-950 text-slate-100 text-xs">
        <div className="bg-slate-900 border-b border-slate-800 p-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-white">WA</div>
          <div>
            <div className="font-bold text-white">Android Messenger</div>
            <div className="text-[10px] text-emerald-400 font-medium">Online</div>
          </div>
        </div>

        <div className="flex-1 p-4 overflow-y-auto space-y-3">
          {messages.map((m, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 p-3 rounded-xl max-w-xs shadow">
              <div className="text-[10px] text-slate-400 mb-1 font-semibold">{m.sender}</div>
              <p className="text-slate-200">{m.text}</p>
              <div className="text-[9px] text-slate-500 text-right mt-1">{m.time}</div>
            </div>
          ))}
        </div>

        <div className="p-3 bg-slate-900 border-t border-slate-800 flex gap-2">
          <input
            type="text"
            value={chatMsg}
            onChange={(e) => setChatMsg(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && chatMsg.trim()) {
                setMessages([...messages, { sender: 'You', text: chatMsg, time: 'Just now' }]);
                setChatMsg('');
              }
            }}
            placeholder="Type a message..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-blue-500"
          />
          <button
            onClick={() => {
              if (chatMsg.trim()) {
                setMessages([...messages, { sender: 'You', text: chatMsg, time: 'Just now' }]);
                setChatMsg('');
              }
            }}
            className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg text-white font-semibold flex items-center gap-1 shadow"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  }

  if (appId === 'youtube') {
    return (
      <div className="flex-1 flex flex-col bg-slate-950 text-slate-100 text-xs p-4 overflow-y-auto space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-sm flex items-center gap-2 text-red-500"><Youtube className="w-5 h-5" /> YouTube Pro</h2>
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 w-48">
            <Search className="w-3.5 h-3.5 text-slate-400 mr-2" />
            <input type="text" placeholder="Search..." className="bg-transparent focus:outline-none text-white text-xs w-full" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow">
            <div className="h-32 bg-slate-800 flex items-center justify-center relative group cursor-pointer">
              <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600" alt="Video thumbnail" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition-all">
                <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white shadow-lg">
                  <Play className="w-5 h-5 fill-white" />
                </div>
              </div>
            </div>
            <div className="p-3">
              <h4 className="font-bold text-white">Windows 11 Pro on Android Smartphone (Official Launch)</h4>
              <p className="text-[10px] text-slate-400 mt-1">TechInsider • 1.2M views • 2 days ago</p>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow">
            <div className="h-32 bg-slate-800 flex items-center justify-center relative group cursor-pointer">
              <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600" alt="Video thumbnail" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition-all">
                <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white shadow-lg">
                  <Play className="w-5 h-5 fill-white" />
                </div>
              </div>
            </div>
            <div className="p-3">
              <h4 className="font-bold text-white">Fluent Design System Deep Dive 2026</h4>
              <p className="text-[10px] text-slate-400 mt-1">Design Masterclass • 450K views • 1 week ago</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (appId === 'spotify') {
    return (
      <div className="flex-1 flex flex-col bg-slate-950 text-slate-100 p-6 justify-between">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-3xl shadow-xl">
            🎵
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Windows 11 Ambient Beats</h2>
            <p className="text-xs text-slate-400">Lo-Fi Coding & Productivity Playlist</p>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex items-center justify-between shadow-lg">
          <div>
            <div className="font-semibold text-white">Fluent Atmosphere</div>
            <div className="text-[10px] text-emerald-400">Now Playing • 0:42 / 3:15</div>
          </div>
          <button onClick={() => alert('Playing/Pausing music')} className="w-12 h-12 rounded-full bg-emerald-500 text-slate-950 font-bold flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
            <Play className="w-5 h-5 fill-slate-950" />
          </button>
        </div>
      </div>
    );
  }

  if (appId === 'camera') {
    return (
      <div className="flex-1 flex flex-col bg-black text-slate-100 items-center justify-center p-4 relative">
        <div className="w-full h-full rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center relative overflow-hidden shadow-2xl">
          <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200" alt="Camera Live View" className="absolute inset-0 w-full h-full object-cover opacity-80" />
          <div className="absolute bottom-6 w-16 h-16 rounded-full border-4 border-white flex items-center justify-center bg-white/25 cursor-pointer active:scale-95 transition-all shadow-xl" onClick={() => alert('Photo captured and saved to Gallery!')}>
            <div className="w-12 h-12 rounded-full bg-white"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-slate-950 text-slate-100 p-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 text-2xl mb-3 shadow-lg">
        📱
      </div>
      <h3 className="font-bold text-white text-sm">Android App Subsystem</h3>
      <p className="text-xs text-slate-400 mt-1">App running natively inside Windows 11 Pro desktop environment.</p>
    </div>
  );
};
