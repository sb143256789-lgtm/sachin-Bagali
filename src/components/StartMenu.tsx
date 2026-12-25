import React, { useState } from 'react';
import { AppItem, SettingsState } from '../types';
import { renderAppIcon } from '../utils/iconMap';
import { Search, Power, RotateCcw, Moon, ChevronRight, User, Sparkles } from 'lucide-react';

interface StartMenuProps {
  apps: AppItem[];
  settings: SettingsState;
  onOpenApp: (appId: any) => void;
  onClose: () => void;
  onTriggerPower: (action: 'shutdown' | 'restart' | 'sleep') => void;
}

export const StartMenu: React.FC<StartMenuProps> = ({
  apps,
  settings,
  onOpenApp,
  onClose,
  onTriggerPower,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showPowerMenu, setShowPowerMenu] = useState(false);

  const filteredApps = apps.filter(app => 
    app.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pinnedApps = apps.filter(app => app.isPinned);

  const glassClass = settings.transparentGlass
    ? 'bg-slate-900/85 backdrop-blur-2xl border border-slate-700/60 shadow-2xl shadow-black/80'
    : 'bg-slate-900 border border-slate-700 shadow-2xl';

  return (
    <div className={`absolute bottom-16 left-1/2 transform -translate-x-1/2 w-[92%] sm:w-[560px] h-[580px] rounded-2xl z-50 flex flex-col p-6 text-slate-100 select-none animate-in fade-in slide-in-from-bottom-5 duration-200 ${glassClass}`}>
      {/* Search Bar */}
      <div className="relative mb-6">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
          <Search className="w-4 h-4" />
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Type here to search apps, settings, and files..."
          className="w-full bg-slate-800/80 border border-slate-700/80 rounded-lg pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-slate-800 transition-all shadow-inner"
          autoFocus
        />
      </div>

      {searchQuery ? (
        /* Search Results Mode */
        <div className="flex-1 overflow-y-auto pr-1">
          <div className="text-xs font-semibold text-slate-400 mb-3">Matching Apps</div>
          <div className="grid grid-cols-4 gap-3">
            {filteredApps.map(app => (
              <button
                key={app.id}
                onClick={() => { onOpenApp(app.id); onClose(); }}
                className="flex flex-col items-center justify-center p-3 rounded-xl hover:bg-white/10 active:scale-95 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-800/90 border border-slate-700/60 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                  {renderAppIcon(app.icon, "w-6 h-6 text-sky-400")}
                </div>
                <span className="text-xs mt-2 text-slate-200 text-center truncate w-full">{app.name}</span>
              </button>
            ))}
            {filteredApps.length === 0 && (
              <div className="col-span-4 text-center py-12 text-slate-400 text-sm">
                No apps found matching "{searchQuery}"
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Standard Start Menu View */
        <div className="flex-1 overflow-y-auto pr-1 space-y-6">
          {/* Pinned Section */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">Pinned</span>
              <button className="text-xs text-blue-400 hover:underline flex items-center gap-1 font-medium">
                All apps <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {pinnedApps.map(app => (
                <button
                  key={app.id}
                  onClick={() => { onOpenApp(app.id); onClose(); }}
                  className="flex flex-col items-center justify-center p-3 rounded-xl hover:bg-white/10 active:scale-95 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-slate-800/90 border border-slate-700/60 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                    {renderAppIcon(app.icon, "w-6 h-6 text-sky-400")}
                  </div>
                  <span className="text-xs mt-2 text-slate-200 text-center truncate w-full">{app.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Recommended / Recent Section */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">Recommended</span>
              <span className="text-xs text-slate-400">More</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div onClick={() => { onOpenApp('explorer'); onClose(); }} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/10 cursor-pointer transition-all">
                <div className="w-9 h-9 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  {renderAppIcon('Folder', "w-5 h-5")}
                </div>
                <div className="overflow-hidden">
                  <div className="text-xs font-medium text-slate-200 truncate">Win11_User_Guide.txt</div>
                  <div className="text-[10px] text-slate-400">Recently opened • Documents</div>
                </div>
              </div>

              <div onClick={() => { onOpenApp('notepad'); onClose(); }} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/10 cursor-pointer transition-all">
                <div className="w-9 h-9 rounded-lg bg-amber-600/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  {renderAppIcon('FileText', "w-5 h-5")}
                </div>
                <div className="overflow-hidden">
                  <div className="text-xs font-medium text-slate-200 truncate">Meeting Notes.md</div>
                  <div className="text-[10px] text-slate-400">2 hours ago • Notepad</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Start Menu Footer */}
      <div className="mt-4 pt-4 border-t border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center gap-3 hover:bg-white/5 p-2 rounded-xl cursor-pointer transition-all">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white font-bold text-sm shadow">
            <User className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-200">Android Pro User</div>
            <div className="text-[10px] text-emerald-400 flex items-center gap-1 font-mono">
              <Sparkles className="w-3 h-3" /> Windows 11 Pro
            </div>
          </div>
        </div>

        {/* Power Menu Popover */}
        <div className="relative">
          {showPowerMenu && (
            <div className="absolute bottom-12 right-0 w-48 bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 rounded-xl shadow-2xl p-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
              <button
                onClick={() => { setShowPowerMenu(false); onTriggerPower('sleep'); }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs text-slate-200 hover:bg-white/10 transition-all"
              >
                <Moon className="w-4 h-4 text-sky-400" /> Sleep
              </button>
              <button
                onClick={() => { setShowPowerMenu(false); onTriggerPower('shutdown'); }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs text-slate-200 hover:bg-white/10 transition-all"
              >
                <Power className="w-4 h-4 text-red-400" /> Shut down
              </button>
              <button
                onClick={() => { setShowPowerMenu(false); onTriggerPower('restart'); }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs text-slate-200 hover:bg-white/10 transition-all"
              >
                <RotateCcw className="w-4 h-4 text-amber-400" /> Restart
              </button>
            </div>
          )}

          <button
            onClick={() => setShowPowerMenu(!showPowerMenu)}
            title="Power"
            className="w-10 h-10 rounded-xl hover:bg-white/15 flex items-center justify-center text-slate-200 transition-all active:scale-95"
          >
            <Power className="w-5 h-5 text-red-400" />
          </button>
        </div>
      </div>
    </div>
  );
};
