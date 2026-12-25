import React, { useState } from 'react';
import { Globe, ArrowLeft, ArrowRight, RotateCw, Star, ShieldCheck, ExternalLink } from 'lucide-react';

export const BrowserApp: React.FC = () => {
  const [url, setUrl] = useState('https://www.google.com');
  const [inputUrl, setInputUrl] = useState('https://www.google.com');

  const handleNavigate = (e: React.FormEvent) => {
    e.preventDefault();
    let finalUrl = inputUrl;
    if (!finalUrl.startsWith('http://') && !finalUrl.startsWith('https://')) {
      finalUrl = 'https://' + finalUrl;
    }
    setUrl(finalUrl);
    setInputUrl(finalUrl);
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-900 text-slate-100 text-xs">
      {/* Browser Toolbar */}
      <div className="bg-slate-800/95 border-b border-slate-700/60 p-2 flex items-center gap-2">
        <div className="flex items-center gap-1">
          <button className="p-1.5 rounded hover:bg-white/10 text-slate-400"><ArrowLeft className="w-4 h-4" /></button>
          <button className="p-1.5 rounded hover:bg-white/10 text-slate-400"><ArrowRight className="w-4 h-4" /></button>
          <button onClick={() => setUrl(url)} className="p-1.5 rounded hover:bg-white/10 text-slate-400"><RotateCw className="w-4 h-4" /></button>
        </div>

        <form onSubmit={handleNavigate} className="flex-1 flex items-center bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-400 mr-2 shrink-0" />
          <input
            type="text"
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            className="w-full bg-transparent focus:outline-none text-slate-100 font-mono text-xs"
          />
        </form>

        <div className="flex items-center gap-1">
          <button onClick={() => alert('Bookmarked!')} className="p-1.5 rounded hover:bg-white/10 text-slate-300"><Star className="w-4 h-4" /></button>
        </div>
      </div>

      {/* Browser Quick Tabs */}
      <div className="bg-slate-950/40 border-b border-slate-800 px-3 py-1.5 flex gap-2 overflow-x-auto">
        <button onClick={() => { setUrl('https://www.google.com'); setInputUrl('https://www.google.com'); }} className="px-3 py-1 rounded bg-blue-600/20 text-blue-400 font-medium">Google</button>
        <button onClick={() => { setUrl('https://en.wikipedia.org'); setInputUrl('https://en.wikipedia.org'); }} className="px-3 py-1 rounded bg-slate-800 text-slate-300 hover:bg-slate-700">Wikipedia</button>
        <button onClick={() => { setUrl('https://github.com'); setInputUrl('https://github.com'); }} className="px-3 py-1 rounded bg-slate-800 text-slate-300 hover:bg-slate-700">GitHub</button>
      </div>

      {/* Browser Content Area */}
      <div className="flex-1 bg-white relative">
        <iframe
          src={url}
          title="Browser View"
          className="w-full h-full border-0"
          sandbox="allow-scripts allow-same-origin allow-forms"
          onError={() => alert('External site restricted embedding. Showing simulated browser view.')}
        />
      </div>
    </div>
  );
};
