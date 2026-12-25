import React, { useState, useEffect } from 'react';
import { AppId, AppItem, WindowState, SettingsState, NotificationItem } from './types';
import { INITIAL_APPS, DEFAULT_SETTINGS } from './data/initialData';
import { Desktop } from './components/Desktop';
import { Taskbar } from './components/Taskbar';
import { StartMenu } from './components/StartMenu';
import { NotificationCenter } from './components/NotificationCenter';
import { WindowManager } from './components/WindowManager';
import { VirtualMouse } from './components/VirtualMouse';
import { PowerScreen } from './components/PowerScreen';
import { AppDrawerModal } from './components/apps/AppDrawerModal';

export default function App() {
  const [settings, setSettings] = useState<SettingsState>(() => {
    const saved = localStorage.getItem('win11_settings');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  const [apps] = useState<AppItem[]>(INITIAL_APPS);
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [isStartOpen, setIsStartOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isAppDrawerOpen, setIsAppDrawerOpen] = useState(false);
  const [powerAction, setPowerAction] = useState<'shutdown' | 'restart' | 'sleep' | null>(null);

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'n-1',
      title: 'Windows 11 Pro Activated',
      message: 'Your Android smartphone is successfully running Windows 11 desktop environment.',
      time: 'Just now',
      app: 'System',
      icon: 'Sparkles',
      read: false,
    },
    {
      id: 'n-2',
      title: 'Android Subsystem Ready',
      message: 'WhatsApp, YouTube, and mobile notifications synced.',
      time: '5m ago',
      app: 'Android',
      icon: 'Smartphone',
      read: false,
    }
  ]);

  useEffect(() => {
    localStorage.setItem('win11_settings', JSON.stringify(settings));
  }, [settings]);

  const handleOpenApp = (appId: AppId) => {
    const app = apps.find(a => a.id === appId);
    if (!app) return;

    setIsStartOpen(false);
    setIsNotificationOpen(false);

    setWindows(prev => {
      const existing = prev.find(w => w.id === appId);
      if (existing) {
        return prev.map(w => w.id === appId ? { ...w, isOpen: true, isMinimized: false, zIndex: Math.max(...prev.map(x => x.zIndex), 0) + 1 } : w);
      } else {
        const newWin: WindowState = {
          id: appId,
          title: app.name,
          icon: app.icon,
          isOpen: true,
          isMinimized: false,
          isMaximized: false,
          zIndex: Math.max(...prev.map(x => x.zIndex), 0) + 1,
          position: { x: 60 + (prev.length * 30) % 200, y: 40 + (prev.length * 30) % 150 },
          size: { width: 780, height: 500 },
        };
        return [...prev, newWin];
      }
    });
  };

  const handleCloseWindow = (id: AppId) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isOpen: false } : w));
  };

  const handleMinimizeWindow = (id: AppId) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMinimized: true } : w));
  };

  const handleMaximizeWindow = (id: AppId) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMaximized: !w.isMaximized } : w));
  };

  const handleFocusWindow = (id: AppId) => {
    setWindows(prev => {
      const maxZ = Math.max(...prev.map(x => x.zIndex), 0);
      return prev.map(w => w.id === id ? { ...w, zIndex: maxZ + 1 } : w);
    });
  };

  const handleUpdateSettings = (newSettings: Partial<SettingsState>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-slate-950 font-sans select-none">
      {/* Power Screen / Sleep Mode */}
      {powerAction && (
        <PowerScreen
          action={powerAction}
          onWakeUp={() => setPowerAction(null)}
        />
      )}

      {/* Optional Phone Frame Wrapper for Smartphone Mockup view */}
      <div className={`w-full h-full flex items-center justify-center transition-all ${
        settings.deviceFrameMode ? 'p-4 sm:p-8 bg-slate-900' : ''
      }`}>
        <div className={`relative overflow-hidden bg-slate-950 shadow-2xl transition-all ${
          settings.deviceFrameMode 
            ? 'w-full max-w-[430px] h-[880px] rounded-[48px] border-[10px] border-slate-800 shadow-black' 
            : 'w-full h-full'
        }`}>
          {/* Desktop & Wallpaper */}
          <Desktop
            apps={apps}
            settings={settings}
            onOpenApp={handleOpenApp}
            onOpenSettings={() => handleOpenApp('settings')}
            onOpenAppDrawer={() => setIsAppDrawerOpen(true)}
          />

          {/* Window Manager */}
          <WindowManager
            windows={windows}
            settings={settings}
            onCloseWindow={handleCloseWindow}
            onMinimizeWindow={handleMinimizeWindow}
            onMaximizeWindow={handleMaximizeWindow}
            onFocusWindow={handleFocusWindow}
            onUpdateSettings={handleUpdateSettings}
          />

          {/* Start Menu Overlay */}
          {isStartOpen && (
            <StartMenu
              apps={apps}
              settings={settings}
              onOpenApp={handleOpenApp}
              onClose={() => setIsStartOpen(false)}
              onTriggerPower={(action) => setPowerAction(action)}
            />
          )}

          {/* Notification Center Overlay */}
          {isNotificationOpen && (
            <NotificationCenter
              settings={settings}
              onUpdateSettings={handleUpdateSettings}
              notifications={notifications}
              onClearNotifications={() => setNotifications([])}
              onClose={() => setIsNotificationOpen(false)}
            />
          )}

          {/* App Drawer Modal */}
          {isAppDrawerOpen && (
            <AppDrawerModal
              apps={apps}
              settings={settings}
              onOpenApp={handleOpenApp}
              onClose={() => setIsAppDrawerOpen(false)}
            />
          )}

          {/* Virtual Mouse Trackpad */}
          {settings.virtualMouseMode && (
            <VirtualMouse onClose={() => handleUpdateSettings({ virtualMouseMode: false })} />
          )}

          {/* Taskbar */}
          <Taskbar
            apps={apps}
            windows={windows}
            settings={settings}
            onOpenApp={handleOpenApp}
            onToggleStartMenu={() => { setIsStartOpen(!isStartOpen); setIsNotificationOpen(false); }}
            onToggleSearch={() => { setIsStartOpen(true); setIsNotificationOpen(false); }}
            onToggleNotificationCenter={() => { setIsNotificationOpen(!isNotificationOpen); setIsStartOpen(false); }}
            onToggleTaskView={() => setIsAppDrawerOpen(true)}
            isStartOpen={isStartOpen}
            isNotificationOpen={isNotificationOpen}
          />
        </div>
      </div>
    </div>
  );
}
