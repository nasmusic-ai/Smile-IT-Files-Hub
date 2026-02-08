
import React, { useState, useRef, useMemo } from 'react';
import { MOCK_FILES } from '../constants';
import { FileItem } from '../types';
import { GoogleGenAI } from '@google/genai';

const FileIcon = ({ type, className = "w-6 h-6" }: { type: FileItem['type'], className?: string }) => {
  const getIconConfig = () => {
    switch (type) {
      case 'pdf': return { color: 'bg-rose-50 text-rose-600', icon: '📕' };
      case 'docx': return { color: 'bg-blue-50 text-blue-600', icon: '📘' };
      case 'xlsx': return { color: 'bg-emerald-50 text-emerald-600', icon: '📗' };
      case 'txt': return { color: 'bg-slate-50 text-slate-500', icon: '📄' };
      case 'zip': return { color: 'bg-amber-50 text-amber-600', icon: '📦' };
      default: return { color: 'bg-slate-50 text-slate-500', icon: '📄' };
    }
  };

  const { color, icon } = getIconConfig();
  return (
    <div className={`${color} ${className} rounded-lg flex items-center justify-center shadow-sm`}>
      <span className="text-lg">{icon}</span>
    </div>
  );
};

const FileHub: React.FC = () => {
  const [files, setFiles] = useState<FileItem[]>(MOCK_FILES);
  const [searchQuery, setSearchQuery] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [activeAnalysisFile, setActiveAnalysisFile] = useState<string | null>(null);
  const [previewFile, setPreviewFile] = useState<FileItem | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const getFileType = (fileName: string): FileItem['type'] => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    if (ext === 'pdf') return 'pdf';
    if (ext === 'docx' || ext === 'doc') return 'docx';
    if (ext === 'xlsx' || ext === 'xls' || ext === 'csv') return 'xlsx';
    if (ext === 'txt') return 'txt';
    return 'zip';
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFiles = event.target.files;
    if (!uploadedFiles || uploadedFiles.length === 0) return;

    const fileList = Array.from(uploadedFiles);
    const processedFiles: FileItem[] = await Promise.all(
      fileList.map(async (file: File) => {
        let content = '';
        if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
          content = await file.text();
        }

        return {
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          size: formatFileSize(file.size),
          type: getFileType(file.name),
          updatedAt: new Date().toISOString().split('T')[0],
          author: 'Current User',
          content: content || undefined,
        };
      })
    );

    setFiles((prev) => [...processedFiles, ...prev]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const filteredFiles = useMemo(() => {
    return files.filter(file => 
      file.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [files, searchQuery]);

  const runAnalysis = async (fileName: string) => {
    setAnalyzing(true);
    setAiAnalysis(null);
    setActiveAnalysisFile(fileName);
    
    if (window.innerWidth < 1024) {
      document.getElementById('ai-insights')?.scrollIntoView({ behavior: 'smooth' });
    }

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Provide a professional summary and hypothetical key contents for a document named "${fileName}" used in an IT Hub context. Keep it concise but insightful.`,
      });
      setAiAnalysis(response.text || 'No analysis available.');
    } catch (error) {
      setAiAnalysis('Error: Ensure your API_KEY is correctly configured in the production environment.');
    } finally {
      setAnalyzing(false);
    }
  };

  const closePreview = () => setPreviewFile(null);

  return (
    <div className="animate-fadeIn pb-12">
      <header className="mb-6 md:mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">IT Asset Dashboard</h2>
          <p className="text-slate-500 text-sm md:text-base">Real-time management and AI-driven document intelligence.</p>
        </div>
        
        <input 
          type="file" 
          ref={fileInputRef}
          onChange={handleFileUpload}
          className="hidden"
          multiple
          accept=".pdf,.docx,.doc,.xlsx,.xls,.txt,.zip,.csv"
        />
        
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 w-full md:w-fit text-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Upload Asset
        </button>
      </header>

      {/* Search Bar */}
      <div className="mb-6 relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <svg className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          placeholder="Search assets by filename..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="block w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
        />
        {searchQuery && (
          <button 
            onClick={() => setSearchQuery('')}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {/* Desktop Table */}
          <div className="hidden md:block bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px] tracking-widest">
                <tr>
                  <th className="px-6 py-4">Resource</th>
                  <th className="px-6 py-4">Dimensions</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredFiles.length > 0 ? filteredFiles.map((file) => (
                  <tr key={file.id} className="hover:bg-slate-50/80 transition-colors group animate-slideInLeft">
                    <td className="px-6 py-5">
                      <div 
                        className="flex items-center gap-4 cursor-pointer"
                        onClick={() => setPreviewFile(file)}
                      >
                        <FileIcon type={file.type} className="w-10 h-10" />
                        <div>
                          <p className="font-bold text-slate-800 text-sm group-hover:text-indigo-600 transition-colors underline decoration-transparent group-hover:decoration-indigo-200">{file.name}</p>
                          <p className="text-[11px] text-slate-400 font-medium">Proprietor: {file.author} • Updated {file.updatedAt}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-tight">
                        {file.size}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <button 
                        onClick={() => runAnalysis(file.name)}
                        className="text-indigo-600 font-bold hover:text-indigo-800 transition-colors text-xs bg-indigo-50/50 hover:bg-indigo-50 px-3 py-1.5 rounded-lg"
                      >
                        ANALYZE
                      </button>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={3} className="px-6 py-20 text-center text-slate-400">
                      {searchQuery ? `No matches found for "${searchQuery}"` : "No assets found. Upload a file to get started."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-3">
            {filteredFiles.length > 0 ? filteredFiles.map((file) => (
              <div key={file.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm active:bg-slate-50 transition-colors animate-fadeIn">
                <div 
                  className="flex items-start justify-between mb-3 cursor-pointer"
                  onClick={() => setPreviewFile(file)}
                >
                  <div className="flex items-center gap-3">
                    <FileIcon type={file.type} className="w-10 h-10" />
                    <div className="max-w-[180px]">
                      <h4 className="font-bold text-slate-900 text-sm truncate">{file.name}</h4>
                      <p className="text-[10px] text-slate-400 font-medium mt-0.5">{file.size} • By {file.author}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-slate-50 pt-3 mt-3">
                  <span className="text-[10px] font-bold text-slate-400">{file.updatedAt}</span>
                  <button 
                    onClick={() => runAnalysis(file.name)}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-sm"
                  >
                    Run Intelligence Analysis
                  </button>
                </div>
              </div>
            )) : (
              <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center text-slate-400">
                {searchQuery ? `No matches found for "${searchQuery}"` : "No assets found."}
              </div>
            )}
          </div>
        </div>

        {/* AI Analysis Sidebar */}
        <div className="space-y-6" id="ai-insights">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xl min-h-[350px] sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-extrabold text-slate-900 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 bg-indigo-100 rounded text-indigo-600 text-xs italic">AI</span>
                Asset Insights
              </h3>
              {activeAnalysisFile && !analyzing && (
                <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-tighter truncate max-w-[150px]">
                  {activeAnalysisFile}
                </span>
              )}
            </div>
            
            {analyzing ? (
              <div className="flex flex-col items-center justify-center h-64 text-slate-400">
                <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-6 shadow-indigo-100 shadow-2xl"></div>
                <p className="text-sm font-bold text-slate-900 mb-1">Synthesizing data...</p>
                <p className="text-xs text-slate-400">Querying Gemini Neural Engine</p>
              </div>
            ) : aiAnalysis ? (
              <div className="animate-fadeIn">
                <div className="prose prose-sm prose-slate">
                  <p className="text-slate-700 leading-relaxed text-sm whitespace-pre-wrap">{aiAnalysis}</p>
                </div>
                <div className="mt-8 flex gap-3">
                  <button 
                    onClick={() => setAiAnalysis(null)}
                    className="flex-1 border border-slate-200 text-slate-500 px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-slate-50 transition-colors"
                  >
                    Clear Result
                  </button>
                  <button className="flex-1 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-black transition-colors">
                    Export PDF
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-center p-6 border-2 border-dashed border-slate-100 rounded-3xl">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-3xl mb-4 grayscale opacity-50">✨</div>
                <h4 className="text-slate-900 font-bold text-sm mb-2">No Active Intelligence</h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Select a technical document from the resource list to generate real-time AI insights, summaries, and action items.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* File Preview Modal */}
      {previewFile && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-fadeIn">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={closePreview}
          ></div>
          <div className="relative bg-white w-full max-w-4xl max-h-[90vh] rounded-[2rem] shadow-2xl flex flex-col overflow-hidden animate-slideInUp">
            <header className="px-6 md:px-8 py-6 border-b border-slate-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-4">
                <FileIcon type={previewFile.type} className="w-12 h-12" />
                <div>
                  <h3 className="text-lg md:text-xl font-extrabold text-slate-900 leading-tight truncate max-w-[200px] md:max-w-md">{previewFile.name}</h3>
                  <p className="text-xs text-slate-500 font-medium">Asset ID: {previewFile.id} • {previewFile.size}</p>
                </div>
              </div>
              <button 
                onClick={closePreview}
                className="p-2 hover:bg-slate-50 rounded-full text-slate-400 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </header>
            
            <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-slate-50">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="md:col-span-3 space-y-6">
                  <div className="bg-white border border-slate-200 rounded-2xl p-6 min-h-[300px] shadow-sm relative overflow-hidden">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Content Preview</h4>
                    {previewFile.content ? (
                      <pre className="text-sm text-slate-700 font-mono whitespace-pre-wrap leading-relaxed">{previewFile.content}</pre>
                    ) : previewFile.type === 'txt' ? (
                      <p className="text-slate-400 italic text-sm">No text data available for this resource.</p>
                    ) : (
                      <div className="flex flex-col items-center justify-center py-12 text-center">
                        <div className="text-4xl mb-4 opacity-20">📂</div>
                        <p className="text-slate-900 font-bold mb-1">Visual Preview Restricted</p>
                        <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
                          Previews for binary formats (.{previewFile.type}) are processed via secure virtualization. Full rendering requires dedicated software components.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Metadata</h4>
                    <div className="space-y-4">
                      <div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Classification</p>
                        <p className="text-sm font-semibold text-slate-800">{previewFile.type.toUpperCase()} DOCUMENT</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Custodian</p>
                        <p className="text-sm font-semibold text-slate-800">{previewFile.author}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Last Synchronized</p>
                        <p className="text-sm font-semibold text-slate-800">{previewFile.updatedAt}</p>
                      </div>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => { runAnalysis(previewFile.name); closePreview(); }}
                    className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold text-sm shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
                  >
                    Analyze with AI
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileHub;
