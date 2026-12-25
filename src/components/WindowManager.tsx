import React, { useState } from 'react';
import { WindowState, SettingsState } from '../types';
import { renderAppIcon } from '../utils/iconMap';
import { Minimize2, Maximize2, X } from 'lucide-react';

import { FileManagerApp } from './apps/FileManagerApp';
import { SettingsApp } from './apps/SettingsApp';
import { BrowserApp } from './apps/BrowserApp';
import { NotepadApp } from './apps/NotepadApp';
import { CalculatorApp } from './apps/CalculatorApp';
import { PhotosApp } from './apps/PhotosApp';
import { PlayStoreApp } from './apps/PlayStoreApp';
import { AndroidAppEmbed } from './apps/AndroidAppEmbed';

interface WindowManagerProps {
  windows: WindowState[];
  settings: SettingsState;
  onCloseWindow: (id: any) => void;
  onMinimizeWindow: (id: any) => void;
  onMaximizeWindow: (id: any) => void;
  onFocusWindow: (id: any) => void;
  onUpdateSettings: (newSettings: Partial<SettingsState>) => void;
}

export const WindowManager: React.FC<WindowManagerProps> = ({
  windows,
  settings,
  onCloseWindow,
  onMinimizeWindow,
  onMaximizeWindow,
  onFocusWindow,
  onUpdateSettings,
}) => {
  const [draggingWindow, setDraggingWindow] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [windowPositions, setWindowPositions] = useState<Record<string, { x: number; y: number }>>({});

  const handleMouseDown = (id: string, e: React.MouseEvent) => {
    onFocusWindow(id);
    const pos = windowPositions[id] || { x: 50, y: 50 };
    setDraggingWindow(id);
    setDragOffset({ x: e.clientX - pos.x, y: e.clientY - pos.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!draggingWindow) return;
    setWindowPositions(prev => ({
      ...prev,
      [draggingWindow]: {
        x: Math.max(0, Math.min(window.innerWidth - 300, e.clientX - dragOffset.x)),
        y: Math.max(0, Math.min(window.innerHeight - 200, e.clientY - dragOffset.y)),
      }
    }));
  };

  const handleMouseUp = () => {
    setDraggingWindow(null);
  };

  const renderAppContent = (id: string) => {
    switch (id) {
      case 'explorer': return <FileManagerApp />;
      case 'settings': return <SettingsApp settings={settings} onUpdateSettings={onUpdateSettings} />;
      case 'browser': return <BrowserApp />;
      case 'notepad': return <NotepadApp />;
      case 'calculator': return <CalculatorApp />;
      case 'photos': return <PhotosApp />;
      case 'store': return <PlayStoreApp />;
      case 'whatsapp':
      case 'youtube':
      case 'instagram':
      case 'spotify':
      case 'tiktok':
      case 'camera':
      case 'phone':
      case 'messages':
        return <AndroidAppEmbed appId={id} />;
      default: return <div className="p-6 text-slate-200">Application running in Windows 11 Pro environment.</div>;
    }
  };

  return (
    <div 
      className="absolute inset-0 pointer-events-none overflow-hidden z-45"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      {windows.map(win => {
        if (!win.isOpen || win.isMinimized) return null;

        const pos = windowPositions[win.id] || win.position;
        const glassClass = settings.transparentGlass
          ? 'bg-slate-900/90 backdrop-blur-2xl border border-slate-700/80 shadow-2xl shadow-black/80'
          : 'bg-slate-900 border border-slate-700 shadow-2xl';

        return (
          <div
            key={win.id}
            onClick={() => onFocusWindow(win.id)}
            style={{
              transform: win.isMaximized ? 'none' : `translate(${pos.x}px, ${pos.y}px)`,
              width: win.isMaximized ? '100vw' : `${win.size.width}px`,
              height: win.isMaximized ? 'calc(100vh - 48px)' : `${win.size.height}px`,
              zIndex: win.zIndex,
            }}
            className={`absolute pointer-events-auto flex flex-col rounded-xl overflow-hidden transition-all duration-150 ${
              win.isMaximized ? 'top-0 left-0 rounded-none' : ''
            } ${glassClass}`}
          >
            {/* Window Title Bar */}
            <div
              onMouseDown={(e) => !win.isMaximized && handleMouseDown(win.id, e)}
              className="h-10 bg-slate-900/95 border-b border-slate-800 flex items-center justify-between px-3.5 select-none cursor-default"
            >
              <div className="flex items-center gap-2.5">
                {renderAppIcon(win.icon, "w-4 h-4 text-sky-400")}
                <span className="text-xs font-medium text-slate-200">{win.title}</span>
              </div>

              {/* Window Controls */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => onMinimizeWindow(win.id)}
                  className="w-7 h-7 rounded hover:bg-white/10 flex items-center justify-center text-slate-300 transition-colors"
                >
                  <Minimize2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onMaximizeWindow(win.id)}
                  className="w-7 h-7 rounded hover:bg-white/10 flex items-center justify-center text-slate-300 transition-colors"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onCloseWindow(win.id)}
                  className="w-7 h-7 rounded hover:bg-red-600 hover:text-white flex items-center justify-center text-slate-300 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Window Body */}
            <div className="flex-1 overflow-hidden flex flex-col bg-slate-950/40">
              {renderAppContent(win.id)}
            </div>
          </div>
        );
      })}
    </div>
  );
};
