import React, { useState } from 'react';
import { INITIAL_FILES } from '../../data/initialData';
import { FileItem } from '../../types';
import { renderAppIcon } from '../../utils/iconMap';
import { Folder, FileText, Image as ImageIcon, ChevronRight, ArrowLeft, Plus, Trash, HardDrive } from 'lucide-react';

export const FileManagerApp: React.FC = () => {
  const [files, setFiles] = useState<FileItem[]>(INITIAL_FILES);
  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(null);

  const currentFolder = currentFolderId ? files.find(f => f.id === currentFolderId) : null;
  const currentFiles = files.filter(f => f.parentId === currentFolderId);

  const handleCreateFolder = () => {
    const name = prompt('Enter new folder name:', 'New Folder');
    if (!name) return;
    const newFolder: FileItem = {
      id: `f-${Date.now()}`,
      name,
      type: 'folder',
      dateModified: 'Just now',
      parentId: currentFolderId,
      icon: 'Folder',
    };
    setFiles([...files, newFolder]);
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-900 text-slate-100 text-xs">
      {/* Top Navigation Ribbon */}
      <div className="bg-slate-800/80 border-b border-slate-700/60 p-2 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            disabled={!currentFolderId}
            onClick={() => {
              if (currentFolderId) {
                const parent = files.find(f => f.id === currentFolderId);
                setCurrentFolderId(parent ? parent.parentId : null);
                setSelectedFile(null);
              }
            }}
            className="p-1.5 rounded hover:bg-white/10 disabled:opacity-40 disabled:hover:bg-transparent"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-1 font-medium text-slate-300">
            <HardDrive className="w-4 h-4 text-blue-400" />
            <span>This PC / Internal Storage</span>
            {currentFolder && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-white">{currentFolder.name}</span>
              </>
            )}
          </div>
        </div>

        <button
          onClick={handleCreateFolder}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold shadow transition-all"
        >
          <Plus className="w-3.5 h-3.5" /> New Folder
        </button>
      </div>

      {/* Main Files Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <div className="w-48 bg-slate-950/40 border-r border-slate-800 p-2 space-y-1 hidden sm:block">
          <div
            onClick={() => { setCurrentFolderId(null); setSelectedFile(null); }}
            className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg cursor-pointer ${!currentFolderId ? 'bg-white/10 text-white font-medium' : 'text-slate-400 hover:bg-white/5'}`}
          >
            <HardDrive className="w-4 h-4 text-blue-400" /> Quick Access
          </div>
          {files.filter(f => f.parentId === null && f.type === 'folder').map(folder => (
            <div
              key={folder.id}
              onClick={() => { setCurrentFolderId(folder.id); setSelectedFile(null); }}
              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg cursor-pointer ${currentFolderId === folder.id ? 'bg-white/10 text-white font-medium' : 'text-slate-400 hover:bg-white/5'}`}
            >
              <Folder className="w-4 h-4 text-amber-400" /> {folder.name}
            </div>
          ))}
        </div>

        {/* Files Grid / List */}
        <div className="flex-1 p-4 overflow-y-auto">
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
            {currentFiles.map(file => (
              <div
                key={file.id}
                onDoubleClick={() => {
                  if (file.type === 'folder') {
                    setCurrentFolderId(file.id);
                  } else {
                    setSelectedFile(file);
                  }
                }}
                onClick={() => setSelectedFile(file)}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border cursor-pointer transition-all ${
                  selectedFile?.id === file.id ? 'bg-blue-600/20 border-blue-500/50 shadow-md' : 'border-transparent hover:bg-white/10 hover:border-white/15'
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shadow">
                  {file.type === 'folder' ? <Folder className="w-6 h-6 text-amber-400" /> : file.type === 'image' ? <ImageIcon className="w-6 h-6 text-sky-400" /> : <FileText className="w-6 h-6 text-emerald-400" />}
                </div>
                <span className="text-[11px] font-medium mt-2 text-center text-slate-200 truncate w-full">{file.name}</span>
                <span className="text-[9px] text-slate-400">{file.size || file.dateModified}</span>
              </div>
            ))}
          </div>

          {currentFiles.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-slate-500">
              <Folder className="w-12 h-12 mb-2 opacity-30" />
              <span>This folder is empty</span>
            </div>
          )}
        </div>
      </div>

      {/* Selected File Preview Modal / Footer */}
      {selectedFile && selectedFile.type !== 'folder' && (
        <div className="p-3 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between">
          <div>
            <span className="font-semibold text-white">{selectedFile.name}</span>
            <span className="text-slate-400 ml-2">({selectedFile.size})</span>
          </div>
          {selectedFile.type === 'image' && (
            <img src={selectedFile.content} alt={selectedFile.name} className="h-12 w-16 object-cover rounded border border-slate-700" />
          )}
          {selectedFile.type === 'text' && (
            <p className="text-slate-300 truncate max-w-xs">{selectedFile.content}</p>
          )}
          <button onClick={() => setSelectedFile(null)} className="px-3 py-1 bg-slate-800 hover:bg-slate-700 rounded text-xs">Close Preview</button>
        </div>
      )}
    </div>
  );
};
