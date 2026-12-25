import React, { useState } from 'react';
import { INITIAL_WALLPAPERS } from '../../data/initialData';
import { Image as ImageIcon, Heart, Share2, Sparkles } from 'lucide-react';

export const PhotosApp: React.FC = () => {
  const [selectedImg, setSelectedImg] = useState(INITIAL_WALLPAPERS[0].url);

  return (
    <div className="flex-1 flex flex-col sm:flex-row bg-slate-900 text-slate-100 overflow-hidden">
      {/* Photo Viewer Main */}
      <div className="flex-1 flex items-center justify-center p-4 bg-slate-950">
        <img src={selectedImg} alt="Gallery Preview" className="max-h-[80%] max-w-full rounded-xl shadow-2xl object-contain border border-slate-800" />
      </div>

      {/* Thumbnails Sidebar */}
      <div className="w-full sm:w-64 bg-slate-900 border-t sm:border-t-0 sm:border-l border-slate-800 p-4 overflow-y-auto space-y-3">
        <div className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
          <ImageIcon className="w-4 h-4 text-sky-400" /> Photos Library
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-2 gap-2">
          {INITIAL_WALLPAPERS.map(wp => (
            <div
              key={wp.id}
              onClick={() => setSelectedImg(wp.url)}
              className={`rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${
                selectedImg === wp.url ? 'border-blue-500 scale-105 shadow-md' : 'border-transparent hover:opacity-80'
              }`}
            >
              <img src={wp.url} alt={wp.name} className="w-full h-16 object-cover" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
