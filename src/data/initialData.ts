import { AppItem, FileItem, NoteItem, SettingsState } from '../types';

export const INITIAL_WALLPAPERS = [
  {
    id: 'win11-default',
    name: 'Windows 11 Glow (Blue)',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2560&auto=format&fit=crop',
  },
  {
    id: 'win11-dark',
    name: 'Windows 11 Flow (Dark)',
    url: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=2560&auto=format&fit=crop',
  },
  {
    id: 'abstract-purple',
    name: 'Fluent Purple Silk',
    url: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=2560&auto=format&fit=crop',
  },
  {
    id: 'nature-peak',
    name: 'Windows Alpine Peak',
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2560&auto=format&fit=crop',
  },
  {
    id: 'cyberpunk-neon',
    name: 'Cyber Neon Horizon',
    url: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=2560&auto=format&fit=crop',
  }
];

export const INITIAL_APPS: AppItem[] = [
  { id: 'explorer', name: 'File Explorer', icon: 'Folder', category: 'system', isPinned: true, isDesktopIcon: true, desktopPosition: { x: 20, y: 20 } },
  { id: 'browser', name: 'Microsoft Edge', icon: 'Globe', category: 'system', isPinned: true, isDesktopIcon: true, desktopPosition: { x: 20, y: 120 } },
  { id: 'settings', name: 'Settings', icon: 'Settings', category: 'system', isPinned: true, isDesktopIcon: true, desktopPosition: { x: 20, y: 220 } },
  { id: 'store', name: 'Microsoft Store', icon: 'ShoppingBag', category: 'system', isPinned: true, isDesktopIcon: true, desktopPosition: { x: 20, y: 320 } },
  { id: 'notepad', name: 'Notepad', icon: 'FileText', category: 'utility', isPinned: true, isDesktopIcon: false },
  { id: 'calculator', name: 'Calculator', icon: 'Calculator', category: 'utility', isPinned: true, isDesktopIcon: false },
  { id: 'photos', name: 'Photos', icon: 'Image', category: 'utility', isPinned: true, isDesktopIcon: true, desktopPosition: { x: 120, y: 20 } },
  { id: 'whatsapp', name: 'WhatsApp', icon: 'MessageCircle', category: 'android', isPinned: true, isDesktopIcon: true, desktopPosition: { x: 120, y: 120 } },
  { id: 'youtube', name: 'YouTube', icon: 'Youtube', category: 'android', isPinned: true, isDesktopIcon: true, desktopPosition: { x: 120, y: 220 } },
  { id: 'instagram', name: 'Instagram', icon: 'Instagram', category: 'android', isPinned: true, isDesktopIcon: false },
  { id: 'spotify', name: 'Spotify', icon: 'Music', category: 'android', isPinned: true, isDesktopIcon: false },
  { id: 'tiktok', name: 'TikTok', icon: 'Video', category: 'android', isPinned: false, isDesktopIcon: false },
  { id: 'camera', name: 'Camera', icon: 'Camera', category: 'android', isPinned: true, isDesktopIcon: false },
  { id: 'phone', name: 'Phone', icon: 'Phone', category: 'android', isPinned: true, isDesktopIcon: false },
  { id: 'messages', name: 'Messages', icon: 'MessageSquare', category: 'android', isPinned: false, isDesktopIcon: false },
  { id: 'terminal', name: 'Windows Terminal', icon: 'Terminal', category: 'utility', isPinned: false, isDesktopIcon: false },
  { id: 'recyclbin', name: 'Recycle Bin', icon: 'Trash2', category: 'system', isPinned: false, isDesktopIcon: true, desktopPosition: { x: 120, y: 320 } }
];

export const DEFAULT_SETTINGS: SettingsState = {
  theme: 'dark',
  wallpaper: INITIAL_WALLPAPERS[0].url,
  taskbarAlignment: 'center',
  accentColor: '#0067c0',
  transparentGlass: true,
  soundEffects: true,
  iconSize: 'medium',
  deviceFrameMode: false,
  virtualMouseMode: false,
};

export const INITIAL_FILES: FileItem[] = [
  { id: 'f-root-docs', name: 'Documents', type: 'folder', dateModified: 'Today, 10:30 AM', parentId: null, icon: 'Folder' },
  { id: 'f-root-pics', name: 'Pictures', type: 'folder', dateModified: 'Yesterday, 4:15 PM', parentId: null, icon: 'Folder' },
  { id: 'f-root-downloads', name: 'Downloads', type: 'folder', dateModified: 'Jan 12, 2026', parentId: null, icon: 'Folder' },
  { id: 'f-doc-1', name: 'Win11_User_Guide.txt', type: 'text', size: '14 KB', dateModified: 'Today, 8:00 AM', parentId: 'f-root-docs', content: 'Welcome to Windows 11 Pro Launcher for Android!\n\nEnjoy desktop multitasking, fluent glassmorphic design, and seamless mobile integration.', icon: 'FileText' },
  { id: 'f-pic-1', name: 'Aurora_Desktop.jpg', type: 'image', size: '2.4 MB', dateModified: 'Yesterday', parentId: 'f-root-pics', content: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000', icon: 'Image' },
  { id: 'f-pic-2', name: 'Alpine_View.jpg', type: 'image', size: '3.1 MB', dateModified: 'Jan 10', parentId: 'f-root-pics', content: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000', icon: 'Image' },
];

export const INITIAL_NOTES: NoteItem[] = [
  {
    id: 'n-1',
    title: 'Meeting Notes',
    content: 'Review Android launcher performance and battery optimization metrics.',
    updatedAt: '2 hours ago',
    color: 'bg-amber-900/40 border-amber-700/50 text-amber-100',
  },
  {
    id: 'n-2',
    title: 'Todo List',
    content: '- Test touch gestures\n- Configure custom app shortcuts\n- Enable dark mode fluent glass',
    updatedAt: 'Yesterday',
    color: 'bg-blue-900/40 border-blue-700/50 text-blue-100',
  }
];
