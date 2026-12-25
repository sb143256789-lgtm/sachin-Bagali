import React from 'react';
import { AppItem, SettingsState } from '../../types';
import { renderAppIcon } from '../../utils/iconMap';
import { X, Search } from 'lucide-react';

interface AppDrawerModalProps {
  apps: AppItem[];
  settings: SettingsState;
  onOpenApp: (appId: any) => void;
  onClose: () => void;
}

export const AppDrawerModal: React.FC<AppDrawerModalProps> = ({ apps, settings, onOpenApp, onClose }) => {
  const glassClass = settings.transparentGlass
    ? 'bg-slate-900/90 backdrop-blur-2xl border border-slate-700/80 shadow-2xl shadow-black/85'
    : 'bg-slate-900 border border-slate-700 shadow-2xl';

  return (
    <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className={`w-full max-w-2xl h-[80%] rounded-2xl flex flex-col p-6 text-slate-100 select-none relative ${glassClass}`}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-base font-bold text-white">All Android & Windows Apps</h2>
            <p className="text-xs text-slate-400">Launch any application instantly</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Apps Grid */}
        <div className="flex-1 overflow-y-auto pr-1 grid grid-cols-4 sm:grid-cols-5 gap-4">
          {apps.map(app => (
            <button
              key={app.id}
              onClick={() => { onOpenApp(app.id); onClose(); }}
              className="flex flex-col items-center justify-center p-3 rounded-xl hover:bg-white/10 active:scale-95 transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-800 border border-slate-700/80 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                {renderAppIcon(app.icon, "w-7 h-7 text-sky-400")}
              </div>
              <span className="text-xs mt-2 text-slate-200 text-center truncate w-full">{app.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
