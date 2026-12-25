import React, { useState } from 'react';
import { SettingsState, NotificationItem } from '../types';
import { 
  Wifi, 
  Bluetooth, 
  Moon, 
  Battery, 
  Volume2, 
  Sun, 
  Smartphone, 
  Cast, 
  Bell, 
  Trash2, 
  Check, 
  VolumeX,
  RotateCw
} from 'lucide-react';

interface NotificationCenterProps {
  settings: SettingsState;
  onUpdateSettings: (newSettings: Partial<SettingsState>) => void;
  notifications: NotificationItem[];
  onClearNotifications: () => void;
  onClose: () => void;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({
  settings,
  onUpdateSettings,
  notifications,
  onClearNotifications,
  onClose,
}) => {
  const [wifiEnabled, setWifiEnabled] = useState(true);
  const [btEnabled, setBtEnabled] = useState(true);
  const [batterySaver, setBatterySaver] = useState(false);
  const [volume, setVolume] = useState(70);
  const [brightness, setBrightness] = useState(90);

  const glassClass = settings.transparentGlass
    ? 'bg-slate-900/85 backdrop-blur-2xl border border-slate-700/60 shadow-2xl shadow-black/85'
    : 'bg-slate-900 border border-slate-700 shadow-2xl';

  const today = new Date();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const firstDayIndex = new Date(today.getFullYear(), today.getMonth(), 1).getDay();

  return (
    <div className={`absolute bottom-14 right-3 w-[92%] sm:w-[400px] h-[580px] rounded-2xl z-50 flex flex-col p-5 text-slate-100 select-none animate-in fade-in slide-in-from-right-5 duration-200 ${glassClass}`}>
      {/* Quick Settings Toggles Grid */}
      <div className="grid grid-cols-3 gap-2.5 mb-5">
        <button
          onClick={() => setWifiEnabled(!wifiEnabled)}
          className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all ${
            wifiEnabled ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Wifi className="w-5 h-5 mb-1.5" />
          <span className="text-[11px] font-medium">Wi-Fi</span>
        </button>

        <button
          onClick={() => setBtEnabled(!btEnabled)}
          className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all ${
            btEnabled ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Bluetooth className="w-5 h-5 mb-1.5" />
          <span className="text-[11px] font-medium">Bluetooth</span>
        </button>

        <button
          onClick={() => onUpdateSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' })}
          className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 text-slate-300 hover:bg-slate-800 transition-all"
        >
          {settings.theme === 'dark' ? <Moon className="w-5 h-5 mb-1.5 text-sky-400" /> : <Sun className="w-5 h-5 mb-1.5 text-amber-400" />}
          <span className="text-[11px] font-medium">{settings.theme === 'dark' ? 'Dark Theme' : 'Light Theme'}</span>
        </button>

        <button
          onClick={() => setBatterySaver(!batterySaver)}
          className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all ${
            batterySaver ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30' : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Battery className="w-5 h-5 mb-1.5" />
          <span className="text-[11px] font-medium">Battery Saver</span>
        </button>

        <button
          onClick={() => onUpdateSettings({ deviceFrameMode: !settings.deviceFrameMode })}
          className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all ${
            settings.deviceFrameMode ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Smartphone className="w-5 h-5 mb-1.5" />
          <span className="text-[11px] font-medium">Phone Frame</span>
        </button>

        <button
          onClick={() => onUpdateSettings({ virtualMouseMode: !settings.virtualMouseMode })}
          className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all ${
            settings.virtualMouseMode ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30' : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Cast className="w-5 h-5 mb-1.5" />
          <span className="text-[11px] font-medium">Trackpad</span>
        </button>
      </div>

      {/* Sliders: Brightness & Volume */}
      <div className="space-y-3 mb-6 bg-slate-800/50 p-3.5 rounded-xl border border-slate-700/50">
        <div className="flex items-center gap-3">
          <Sun className="w-4 h-4 text-amber-400" />
          <input
            type="range"
            min="10"
            max="100"
            value={brightness}
            onChange={(e) => setBrightness(Number(e.target.value))}
            className="w-full accent-blue-500 h-1.5 bg-slate-700 rounded-lg cursor-pointer"
          />
          <span className="text-xs font-mono w-8 text-right text-slate-300">{brightness}%</span>
        </div>

        <div className="flex items-center gap-3">
          {volume === 0 ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-sky-400" />}
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-full accent-blue-500 h-1.5 bg-slate-700 rounded-lg cursor-pointer"
          />
          <span className="text-xs font-mono w-8 text-right text-slate-300">{volume}%</span>
        </div>
      </div>

      {/* Calendar View */}
      <div className="mb-6 bg-slate-800/40 p-3.5 rounded-xl border border-slate-700/50">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-slate-200">
            {today.toLocaleDateString([], { month: 'long', year: 'numeric' })}
          </span>
          <span className="text-[10px] text-blue-400 font-medium">Today</span>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-slate-400 mb-1 font-medium">
          <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-xs">
          {Array.from({ length: firstDayIndex }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const dayNum = i + 1;
            const isToday = dayNum === today.getDate();
            return (
              <div
                key={dayNum}
                className={`py-1 rounded-md transition-all ${
                  isToday ? 'bg-blue-600 text-white font-bold shadow-sm' : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                {dayNum}
              </div>
            );
          })}
        </div>
      </div>

      {/* Notifications Section */}
      <div className="flex-1 overflow-y-auto pr-1">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
            <Bell className="w-3.5 h-3.5" /> Notifications ({notifications.length})
          </span>
          {notifications.length > 0 && (
            <button
              onClick={onClearNotifications}
              className="text-[11px] text-slate-400 hover:text-red-400 transition-colors flex items-center gap-1"
            >
              <Trash2 className="w-3 h-3" /> Clear all
            </button>
          )}
        </div>

        <div className="space-y-2">
          {notifications.map(n => (
            <div
              key={n.id}
              className="bg-slate-800/80 border border-slate-700/60 p-3 rounded-xl hover:bg-slate-800 transition-all shadow"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold text-slate-200">{n.title}</span>
                <span className="text-[10px] text-slate-400">{n.time}</span>
              </div>
              <p className="text-xs text-slate-300">{n.message}</p>
            </div>
          ))}
          {notifications.length === 0 && (
            <div className="text-center py-8 text-slate-400 text-xs">
              No new notifications
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
