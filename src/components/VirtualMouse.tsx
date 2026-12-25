import React, { useState } from 'react';
import { MousePointer, X } from 'lucide-react';

interface VirtualMouseProps {
  onClose: () => void;
}

export const VirtualMouse: React.FC<VirtualMouseProps> = ({ onClose }) => {
  const [cursorPos, setCursorPos] = useState({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const [isDragging, setIsDragging] = useState(false);

  const handleTouchMove = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    setCursorPos({ x: touch.clientX, y: touch.clientY });
  };

  return (
    <>
      {/* Floating Cursor */}
      <div
        className="fixed z-55 pointer-events-none transform -translate-x-1/2 -translate-y-1/2 drop-shadow-2xl"
        style={{ left: cursorPos.x, top: cursorPos.y }}
      >
        <div className="w-5 h-5 bg-blue-500 border-2 border-white rounded-full shadow-lg flex items-center justify-center animate-pulse">
          <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
        </div>
      </div>

      {/* Floating Trackpad Control Overlay at bottom right */}
      <div className="fixed bottom-16 right-4 z-55 bg-slate-900/90 backdrop-blur-xl border border-slate-700 rounded-2xl p-3 shadow-2xl flex flex-col items-center gap-2 text-slate-100 select-none">
        <div className="flex items-center justify-between w-full px-1">
          <span className="text-xs font-bold flex items-center gap-1.5"><MousePointer className="w-3.5 h-3.5 text-cyan-400" /> Touchpad</span>
          <button onClick={onClose} className="w-6 h-6 rounded-full hover:bg-white/10 flex items-center justify-center">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div
          onTouchStart={() => setIsDragging(true)}
          onTouchMove={handleTouchMove}
          onTouchEnd={() => setIsDragging(false)}
          onMouseDown={() => setIsDragging(true)}
          onMouseMove={(e) => isDragging && setCursorPos({ x: e.clientX, y: e.clientY })}
          onMouseUp={() => setIsDragging(false)}
          className="w-48 h-32 bg-slate-800/90 border border-slate-700 rounded-xl flex items-center justify-center text-slate-400 text-xs text-center p-2 cursor-pointer active:bg-slate-700/80 transition-colors shadow-inner"
        >
          Drag here to move mouse cursor on mobile screen
        </div>

        <div className="flex gap-2 w-full">
          <button
            onClick={() => {
              // Click action at cursorPos
              const el = document.elementFromPoint(cursorPos.x, cursorPos.y);
              if (el) (el as HTMLElement).click();
            }}
            className="flex-1 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold shadow active:scale-95 transition-all"
          >
            Left Click
          </button>
          <button
            onClick={() => {
              const el = document.elementFromPoint(cursorPos.x, cursorPos.y);
              if (el) {
                const event = new MouseEvent('contextmenu', { bubbles: true, clientX: cursorPos.x, clientY: cursorPos.y });
                el.dispatchEvent(event);
              }
            }}
            className="flex-1 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-xs font-semibold shadow active:scale-95 transition-all"
          >
            Right Click
          </button>
        </div>
      </div>
    </>
  );
};
