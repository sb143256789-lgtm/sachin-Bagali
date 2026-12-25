import React from 'react';
import {
  Folder,
  Globe,
  Settings,
  ShoppingBag,
  FileText,
  Calculator,
  Image,
  MessageCircle,
  Youtube,
  Instagram,
  Music,
  Video,
  Camera,
  Phone,
  MessageSquare,
  Terminal,
  Trash2,
  AppWindow,
  Search,
  Wifi,
  Battery,
  Volume2,
  Bell,
  Power,
  RotateCcw,
  Maximize2,
  Minimize2,
  X,
  Plus,
  ArrowLeft,
  ArrowRight,
  MoreVertical,
  Check,
  Star,
  Download,
  Upload,
  User,
  Layout,
  Sun,
  Moon,
  VolumeX,
  Bluetooth,
  MoonStar,
  Cast,
  Lock,
  Smartphone,
  MousePointer,
  HelpCircle,
  ExternalLink,
  Edit3,
  Trash,
  Play,
  Pause,
  SkipForward,
  Heart,
  Share2,
  Sparkles
} from 'lucide-react';

export const renderAppIcon = (iconName: string, className: string = "w-6 h-6") => {
  switch (iconName) {
    case 'Folder': return <Folder className={className} />;
    case 'Globe': return <Globe className={className} />;
    case 'Settings': return <Settings className={className} />;
    case 'ShoppingBag': return <ShoppingBag className={className} />;
    case 'FileText': return <FileText className={className} />;
    case 'Calculator': return <Calculator className={className} />;
    case 'Image': return <Image className={className} />;
    case 'MessageCircle': return <MessageCircle className={className} />;
    case 'Youtube': return <Youtube className={className} />;
    case 'Instagram': return <Instagram className={className} />;
    case 'Music': return <Music className={className} />;
    case 'Video': return <Video className={className} />;
    case 'Camera': return <Camera className={className} />;
    case 'Phone': return <Phone className={className} />;
    case 'MessageSquare': return <MessageSquare className={className} />;
    case 'Terminal': return <Terminal className={className} />;
    case 'Trash2': return <Trash2 className={className} />;
    default: return <AppWindow className={className} />;
  }
};
