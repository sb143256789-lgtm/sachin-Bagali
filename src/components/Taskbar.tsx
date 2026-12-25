import React, { useState, useEffect } from 'react';
import { AppItem, WindowState, SettingsState } from '../types';
import { renderAppIcon } from '../utils/iconMap';
import { Search, LayoutGrid, Wifi, Battery, Volume2, Bell, ChevronUp } from 'lucide-react';

interface TaskbarProps {
  apps: AppItem[];
  windows: WindowState[];
  settings: SettingsState;
  onOpenApp: (appId: any) => void;
  onToggleStartMenu: () => void;
  onToggleSearch: () => void;
  onToggleNotificationCenter: () => void;
  onToggleTaskView: () => void;
  isStartOpen: boolean;
  isNotificationOpen: boolean;
}

export const Taskbar: React.FC<TaskbarProps> = ({
  apps,
  windows,
  settings,
  onOpenApp,
  onToggleStartMenu,
  onToggleSearch,
  onToggleNotificationCenter,
  onToggleTaskView,
  isStartOpen,
  isNotificationOpen,
}) => {
  const [time, setTime] = useState(new Date());
  const [batteryLevel, setBatteryLevel] = useState(88);
  const [isCharging, setIsCharging] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    // Try to get actual battery if available
    if ('getBattery' in navigator) {
      (navigator as any).getBattery().then((battery: any) => {
        setBatteryLevel(Math.round(battery.level * 100));
        setIsCharging(battery.charging);
      });
    }
    return () => clearInterval(timer);
  }, []);

  const alignmentClass = settings.taskbarAlignment === 'center' ? 'justify-center' : 'justify-start pl-3';
  const glassClass = settings.transparentGlass 
    ? 'bg-slate-900/75 backdrop-blur-xl border-t border-slate-700/50 shadow-2xl shadow-black/50' 
    : 'bg-slate-900 border-t border-slate-800';

  const pinnedApps = apps.filter(app => app.isPinned);

  return (
    <div className={`absolute bottom-0 left-0 right-0 h-12 z-50 flex items-center px-2 select-none ${glassClass} transition-all duration-300`}>
      {/* Left side info (if center aligned) or empty */}
      {settings.taskbarAlignment === 'center' && <div className="absolute left-3 hidden md:flex items-center gap-2 text-xs text-slate-300 font-medium">
        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Win 11 Pro</span>
      </div>}

      {/* Main Taskbar Icons */}
      <div className={`flex-1 flex items-center gap-1 ${alignmentClass}`}>
        {/* Start Button */}
        <button
          onClick={onToggleStartMenu}
          title="Start"
          className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-150 hover:bg-white/10 active:scale-95 relative ${isStartOpen ? 'bg-white/15 shadow-inner' : ''}`}
        >
          <div className="grid grid-cols-2 gap-0.5 w-5 h-5 text-blue-400">
            <div className="bg-blue-400 rounded-xs"></div>
            <div className="bg-cyan-400 rounded-xs"></div>
            <div className="bg-blue-500 rounded-xs"></div>
            <div className="bg-sky-400 rounded-xs"></div>
          </div>
          {isStartOpen && <div className="absolute bottom-0 w-2 h-0.5 bg-blue-500 rounded-full"></div>}
        </button>

        {/* Search Button */}
        <button
          onClick={onToggleSearch}
          title="Search"
          className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-200 hover:bg-white/10 active:scale-95 transition-all"
        >
          <Search className="w-5 h-5" />
        </button>

        {/* Task View / Virtual Desktops */}
        <button
          onClick={onToggleTaskView}
          title="Task View"
          className="w-10 h-10 rounded-lg hidden sm:flex items-center justify-center text-slate-200 hover:bg-white/10 active:scale-95 transition-all"
        >
          <LayoutGrid className="w-5 h-5" />
        </button>

        <div className="w-[1px] h-5 bg-white/15 mx-1 hidden sm:block"></div>

        {/* Pinned & Running Apps */}
        {pinnedApps.map(app => {
          const win = windows.find(w => w.id === app.id);
          const isOpen = win && win.isOpen;
          const isMinimized = win && win.isMinimized;

          return (
            <button
              key={app.id}
              onClick={() => onOpenApp(app.id)}
              title={app.name}
              className={`w-10 h-10 rounded-lg flex items-center justify-center text-slate-200 hover:bg-white/10 active:scale-95 relative transition-all group ${
                isOpen ? 'bg-white/10' : ''
              }`}
            >
              <div className="transform transition-transform group-hover:scale-110">
                {renderAppIcon(app.icon, "w-5 h-5 text-sky-400")}
              </div>

              {/* Running Indicator Dot / Bar */}
              {isOpen && (
                <div 
                  className={`absolute bottom-0.5 rounded-full transition-all duration-200 ${
                    isMinimized ? 'w-1.5 h-1 bg-slate-400' : 'w-3.5 h-0.5 bg-blue-500 shadow-sm shadow-blue-400'
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Right Tray Area */}
      <div className="absolute right-2 flex items-center gap-1 text-slate-200">
        <button className="w-8 h-8 rounded hover:bg-white/10 hidden md:flex items-center justify-center">
          <ChevronUp className="w-4 h-4 text-slate-400" />
        </button>
        <div className="hidden sm:flex items-center gap-2 px-1.5 py-1 rounded hover:bg-white/10 cursor-pointer text-xs">
          <Wifi className="w-4 h-4" />
          <Volume2 className="w-4 h-4" />
          <span className="flex items-center gap-1">
            <Battery className="w-4 h-4" />
            <span className="font-mono">{batteryLevel}%</span>
          </span>
        </div>

        {/* Notification & Clock Tray */}
        <button
          onClick={onToggleNotificationCenter}
          className={`flex items-center gap-2 px-2.5 py-1.5 rounded-md hover:bg-white/10 active:scale-95 transition-all text-xs ${
            isNotificationOpen ? 'bg-white/15' : ''
          }`}
        >
          <div className="text-right">
            <div className="font-medium text-slate-100">
              {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
            <div className="text-[10px] text-slate-400">
              {time.toLocaleDateString([], { month: 'numeric', day: 'numeric', year: '2-digit' })}
            </div>
          </div>
          <Bell className="w-3.5 h-3.5 text-slate-300 ml-1" />
        </button>
      </div>
    </div>
  );
};
