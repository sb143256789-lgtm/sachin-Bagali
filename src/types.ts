export type AppId = 
  | 'explorer'
  | 'settings'
  | 'browser'
  | 'notepad'
  | 'calculator'
  | 'photos'
  | 'store'
  | 'whatsapp'
  | 'youtube'
  | 'instagram'
  | 'spotify'
  | 'tiktok'
  | 'camera'
  | 'phone'
  | 'messages'
  | 'terminal'
  | 'recyclbin';

export interface AppItem {
  id: AppId;
  name: string;
  icon: string; // lucide icon name or image url
  category: 'system' | 'android' | 'utility';
  isPinned?: boolean;
  isDesktopIcon?: boolean;
  desktopPosition?: { x: number; y: number };
}

export interface WindowState {
  id: AppId;
  title: string;
  icon: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
  initialData?: any;
}

export interface SettingsState {
  theme: 'dark' | 'light';
  wallpaper: string;
  taskbarAlignment: 'center' | 'left';
  accentColor: string;
  transparentGlass: boolean;
  soundEffects: boolean;
  iconSize: 'small' | 'medium' | 'large';
  deviceFrameMode: boolean; // phone frame mockup vs fullscreen
  virtualMouseMode: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  app: string;
  icon: string;
  read: boolean;
}

export interface FileItem {
  id: string;
  name: string;
  type: 'folder' | 'file' | 'image' | 'text';
  size?: string;
  dateModified: string;
  parentId: string | null;
  content?: string;
  icon?: string;
}

export interface NoteItem {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
  color: string;
}
