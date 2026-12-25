import React, { useState } from 'react';
import { ShoppingBag, Star, Download, Check, Search } from 'lucide-react';

export const PlayStoreApp: React.FC = () => {
  const [installed, setInstalled] = useState<Record<string, boolean>>({
    'Netflix': false,
    'Discord': true,
    'Spotify': true,
    'Reddit': false,
  });

  const appsList = [
    { id: 'Netflix', name: 'Netflix', category: 'Streaming & Entertainment', rating: '4.8', icon: '🎬' },
    { id: 'Discord', name: 'Discord', category: 'Communication', rating: '4.7', icon: '💬' },
    { id: 'Spotify', name: 'Spotify Music', category: 'Music & Audio', rating: '4.9', icon: '🎵' },
    { id: 'Reddit', name: 'Reddit', category: 'Social News', rating: '4.6', icon: '🤖' },
  ];

  const toggleInstall = (id: string) => {
    setInstalled(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-900 text-slate-100 p-6 overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-emerald-400" /> Microsoft Store / Google Play
          </h2>
          <p className="text-xs text-slate-400">Download Android and Windows 11 apps seamlessly.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {appsList.map(app => (
          <div key={app.id} className="bg-slate-800/80 border border-slate-700/60 p-4 rounded-xl flex items-center justify-between gap-4 shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-2xl shadow">
                {app.icon}
              </div>
              <div>
                <h3 className="text-xs font-bold text-white">{app.name}</h3>
                <p className="text-[10px] text-slate-400">{app.category}</p>
                <div className="flex items-center gap-1 mt-1 text-[10px] text-amber-400 font-medium">
                  <Star className="w-3 h-3 fill-amber-400" /> {app.rating} ★
                </div>
              </div>
            </div>

            <button
              onClick={() => toggleInstall(app.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow ${
                installed[app.id] ? 'bg-slate-700 text-slate-200 hover:bg-red-600/20 hover:text-red-400' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/30'
              }`}
            >
              {installed[app.id] ? <><Check className="w-3.5 h-3.5" /> Installed</> : <><Download className="w-3.5 h-3.5" /> Install</>}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
