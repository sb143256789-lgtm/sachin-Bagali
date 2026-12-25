import React, { useState } from 'react';
import { Save, FileText, Check } from 'lucide-react';

export const NotepadApp: React.FC = () => {
  const [text, setText] = useState('Welcome to Windows 11 Pro Notepad for Android!\n\nType your notes here. All changes are saved instantly.');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    localStorage.setItem('win11_notepad', text);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-900 text-slate-100 text-xs">
      {/* Menu bar */}
      <div className="bg-slate-800/80 border-b border-slate-700/60 p-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-amber-400" />
          <span className="font-medium">Untitled - Notepad</span>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold shadow transition-all"
        >
          {saved ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Save className="w-3.5 h-3.5" />}
          {saved ? 'Saved!' : 'Save Note'}
        </button>
      </div>

      {/* Editor Textarea */}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 bg-slate-950/50 p-4 text-slate-100 font-mono text-sm resize-none focus:outline-none leading-relaxed"
        placeholder="Start typing..."
      />
    </div>
  );
};
