import React, { useEffect, useState } from 'react';
import { Power, RotateCcw } from 'lucide-react';

interface PowerScreenProps {
  action: 'shutdown' | 'restart' | 'sleep';
  onWakeUp: () => void;
}

export const PowerScreen: React.FC<PowerScreenProps> = ({ action, onWakeUp }) => {
  const [statusText, setStatusText] = useState(
    action === 'shutdown' ? 'Shutting down...' : action === 'restart' ? 'Restarting...' : 'Going to sleep...'
  );

  useEffect(() => {
    if (action === 'shutdown') {
      const timer = setTimeout(() => {
        setStatusText('Click anywhere or press Power to turn on Windows 11');
      }, 3000);
      return () => clearTimeout(timer);
    } else if (action === 'restart') {
      const timer = setTimeout(() => {
        onWakeUp();
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [action, onWakeUp]);

  return (
    <div
      onClick={() => action === 'shutdown' && onWakeUp()}
      className="absolute inset-0 bg-black z-55 flex flex-col items-center justify-center text-slate-100 select-none cursor-pointer"
    >
      {/* Windows 11 Spinning Dots Loader */}
      <div className="flex flex-col items-center gap-8">
        {action !== 'shutdown' || statusText.includes('Click') ? (
          <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center shadow-2xl shadow-blue-500/50 animate-pulse">
            {action === 'restart' ? <RotateCcw className="w-8 h-8 text-white animate-spin" /> : <Power className="w-8 h-8 text-white" />}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
          </div>
        )}

        <div className="text-center">
          <h2 className="text-lg font-medium text-slate-200 tracking-wide">{statusText}</h2>
          <p className="text-xs text-slate-500 mt-2">Windows 11 Pro Android Edition</p>
        </div>
      </div>
    </div>
  );
};
