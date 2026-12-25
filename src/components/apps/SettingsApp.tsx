import React from 'react';
import { SettingsState } from '../../types';
import { INITIAL_WALLPAPERS } from '../../data/initialData';
import { Monitor, Smartphone, Volume2, Shield, Sliders, Palette, Check } from 'lucide-react';

interface SettingsAppProps {
  settings: SettingsState;
  onUpdateSettings: (newSettings: Partial<SettingsState>) => void;
}

export const SettingsApp: React.FC<SettingsAppProps> = ({ settings, onUpdateSettings }) => {
  return (
    <div className="flex-1 flex bg-slate-900 text-slate-100 text-xs overflow-hidden">
      {/* Settings Sidebar */}
      <div className="w-52 bg-slate-950/50 border-r border-slate-800 p-3 space-y-1 hidden sm:block">
        <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-blue-600/20 text-blue-400 font-semibold">
          <Monitor className="w-4 h-4" /> Personalization
        </div>
        <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-400 hover:bg-white/5 cursor-pointer">
          <Smartphone className="w-4 h-4" /> System & Battery
        </div>
        <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-400 hover:bg-white/5 cursor-pointer">
          <Volume2 className="w-4 h-4" /> Sound & Haptics
        </div>
        <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-400 hover:bg-white/5 cursor-pointer">
          <Shield className="w-4 h-4" /> Privacy & Security
        </div>
      </div>

      {/* Settings Content Area */}
      <div className="flex-1 p-6 overflow-y-auto space-y-6">
        <div>
          <h2 className="text-base font-bold text-white mb-1 flex items-center gap-2">
            <Palette className="w-5 h-5 text-blue-400" /> Windows 11 Personalization
          </h2>
          <p className="text-slate-400">Customize your desktop wallpaper, taskbar alignment, and glass theme.</p>
        </div>

        {/* Wallpaper Picker */}
        <div className="space-y-3">
          <label className="font-semibold text-slate-200">Desktop Wallpapers</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {INITIAL_WALLPAPERS.map(wp => (
              <div
                key={wp.id}
                onClick={() => onUpdateSettings({ wallpaper: wp.url })}
                className={`relative rounded-xl overflow-hidden border-2 cursor-pointer group transition-all ${
                  settings.wallpaper === wp.url ? 'border-blue-500 shadow-lg shadow-blue-500/30' : 'border-slate-700 hover:border-slate-500'
                }`}
              >
                <img src={wp.url} alt={wp.name} className="w-full h-24 object-cover group-hover:scale-105 transition-transform" />
                <div className="absolute inset-x-0 bottom-0 bg-black/60 backdrop-blur-sm p-1.5 text-[10px] text-white font-medium text-center">
                  {wp.name}
                </div>
                {settings.wallpaper === wp.url && (
                  <div className="absolute top-2 right-2 bg-blue-600 text-white rounded-full p-1 shadow">
                    <Check className="w-3 h-3" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Taskbar Alignment */}
        <div className="space-y-3 pt-4 border-t border-slate-800">
          <label className="font-semibold text-slate-200">Taskbar Alignment</label>
          <div className="flex gap-3">
            <button
              onClick={() => onUpdateSettings({ taskbarAlignment: 'center' })}
              className={`flex-1 p-3 rounded-xl border flex items-center justify-center gap-2 font-medium transition-all ${
                settings.taskbarAlignment === 'center' ? 'bg-blue-600/20 border-blue-500 text-white' : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800'
              }`}
            >
              Centered Icons (Windows 11 Default)
            </button>
            <button
              onClick={() => onUpdateSettings({ taskbarAlignment: 'left' })}
              className={`flex-1 p-3 rounded-xl border flex items-center justify-center gap-2 font-medium transition-all ${
                settings.taskbarAlignment === 'left' ? 'bg-blue-600/20 border-blue-500 text-white' : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800'
              }`}
            >
              Left-Aligned Icons
            </button>
          </div>
        </div>

        {/* Transparent Glass Effect */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <div>
            <div className="font-semibold text-slate-200">Fluent Glassmorphism</div>
            <div className="text-[10px] text-slate-400">Enable frosted glass blur effects across start menu and taskbar</div>
          </div>
          <button
            onClick={() => onUpdateSettings({ transparentGlass: !settings.transparentGlass })}
            className={`w-12 h-6 rounded-full transition-colors relative ${settings.transparentGlass ? 'bg-blue-600' : 'bg-slate-700'}`}
          >
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${settings.transparentGlass ? 'right-1' : 'left-1'}`} />
          </button>
        </div>
      </div>
    </div>
  );
};
