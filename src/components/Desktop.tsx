import React, { useState } from 'react';
import { AppItem, SettingsState } from '../types';
import { renderAppIcon } from '../utils/iconMap';
import { RefreshCw, FolderPlus, Settings, Sliders, Monitor, Sparkles } from 'lucide-react';

interface DesktopProps {
  apps: AppItem[];
  settings: SettingsState;
  onOpenApp: (appId: any) => void;
  onOpenSettings: () => void;
  onOpenAppDrawer: () => void;
}

export const Desktop: React.FC<DesktopProps> = ({
  apps,
  settings,
  onOpenApp,
  onOpenSettings,
  onOpenAppDrawer,
}) => {
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

  const desktopApps = apps.filter(app => app.isDesktopIcon);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({ x: Math.min(e.clientX, window.innerWidth - 220), y: Math.min(e.clientY, window.innerHeight - 280) });
  };

  const handleClick = () => {
    if (contextMenu) setContextMenu(null);
  };

  return (
    <div
      className="absolute inset-0 overflow-hidden bg-cover bg-center select-none pb-12"
      style={{ backgroundImage: `url(${settings.wallpaper})` }}
      onContextMenu={handleContextMenu}
      onClick={handleClick}
    >
      {/* Subtle Gradient Overlay for enhanced desktop visibility */}
      <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-black/25 pointer-events-none"></div>

      {/* Desktop Icons Grid */}
      <div className="relative z-10 p-4 grid grid-flow-col grid-rows-6 sm:grid-rows-5 gap-4 w-fit max-h-full">
        {desktopApps.map(app => (
          <div
            key={app.id}
            onDoubleClick={() => onOpenApp(app.id)}
            onClick={() => {
              // Mobile tap support: single tap or double tap
            }}
            className="flex flex-col items-center justify-center w-20 p-2 rounded-xl hover:bg-white/10 hover:backdrop-blur-sm border border-transparent hover:border-white/20 cursor-pointer transition-all group active:scale-95"
            title={app.name}
          >
            <div className="w-12 h-12 rounded-2xl bg-slate-800/80 backdrop-blur-md border border-slate-700/60 shadow-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
              {renderAppIcon(app.icon, "w-6 h-6 text-sky-400")}
            </div>
            <span className="text-[11px] font-medium text-white drop-shadow-md text-center mt-1.5 line-clamp-2 px-1">
              {app.name}
            </span>
          </div>
        ))}
      </div>

      {/* Right-Click Context Menu */}
      {contextMenu && (
        <div
          className="absolute z-50 w-56 bg-slate-900/90 backdrop-blur-2xl border border-slate-700/80 rounded-xl shadow-2xl p-1.5 text-slate-100 text-xs animate-in fade-in zoom-in-95 duration-100"
          style={{ top: contextMenu.y, left: contextMenu.x }}
        >
          <button
            onClick={() => { setContextMenu(null); onOpenAppDrawer(); }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition-all text-left"
          >
            <Sparkles className="w-4 h-4 text-sky-400" /> Open App Drawer
          </button>
          <button
            onClick={() => { setContextMenu(null); alert('New folder created on Desktop'); }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition-all text-left"
          >
            <FolderPlus className="w-4 h-4 text-amber-400" /> New Folder
          </button>
          <div className="h-[1px] bg-slate-800 my-1"></div>
          <button
            onClick={() => { setContextMenu(null); onOpenSettings(); }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition-all text-left"
          >
            <Sliders className="w-4 h-4 text-purple-400" /> Personalize Wallpaper
          </button>
          <button
            onClick={() => { setContextMenu(null); window.location.reload(); }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition-all text-left"
          >
            <RefreshCw className="w-4 h-4 text-emerald-400" /> Refresh Desktop
          </button>
          <div className="h-[1px] bg-slate-800 my-1"></div>
          <button
            onClick={() => { setContextMenu(null); onOpenSettings(); }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition-all text-left"
          >
            <Monitor className="w-4 h-4 text-cyan-400" /> Display Settings
          </button>
        </div>
      )}
    </div>
  );
};
