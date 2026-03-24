import React from 'react';
import { mockMatter, mockDocuments } from '../store/mockData';
import { FileText, Folder, Plus, Search, Settings, ChevronRight, Clock, Users, Scale, Github } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f5f5f4] flex flex-col font-sans">
      <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 shrink-0 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-slate-900 rounded-md flex items-center justify-center text-white font-bold text-xl shadow-sm">
            <Scale className="w-5 h-5" />
          </div>
          <h1 className="font-bold text-xl tracking-tight text-slate-900">LexCanvas</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search matters, documents..." 
              className="pl-9 pr-4 py-2 bg-gray-100 border-transparent rounded-full text-sm focus:bg-white focus:border-slate-500 focus:ring-2 focus:ring-slate-200 outline-none w-64 transition-all"
            />
          </div>
          <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
            <Settings className="w-5 h-5" />
          </button>
          <a href="https://github.com/randomsoftwareguy1/pleadingformatted" target="_blank" rel="noopener noreferrer" className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
            <Github className="w-5 h-5" />
          </a>
          <div className="w-8 h-8 bg-slate-100 border border-slate-200 rounded-full flex items-center justify-center text-slate-700 font-semibold text-sm shadow-sm">
            JL
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Active Matters</h2>
            <p className="text-slate-500 mt-1 text-sm">Manage your litigation files and document sets</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-md hover:bg-slate-800 font-medium shadow-sm transition-colors">
            <Plus className="w-4 h-4" />
            New Matter
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Matter Card */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-all group">
            <div className="p-5 border-b border-gray-100">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-50 text-slate-700 rounded-lg border border-slate-100">
                    <Folder className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 truncate max-w-[200px]" title={mockMatter.caseName}>{mockMatter.caseName}</h3>
                    <p className="text-xs text-slate-500 font-mono mt-0.5">{mockMatter.caseNumber}</p>
                  </div>
                </div>
                <button className="text-slate-400 hover:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-5">
                <div>
                  <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Court</p>
                  <p className="text-xs text-slate-700 truncate" title={mockMatter.court.name}>{mockMatter.court.name}</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Judge</p>
                  <p className="text-xs text-slate-700 truncate">{mockMatter.judge}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-50 p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Recent Filings</h4>
                <span className="text-[10px] font-medium text-slate-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Updated Today
                </span>
              </div>
              
              <div className="space-y-2">
                {mockDocuments.map(doc => (
                  <button 
                    key={doc.id}
                    onClick={() => navigate(`/editor/${doc.id}`)}
                    className="w-full flex items-center gap-3 p-2.5 bg-white hover:bg-slate-100 rounded-md border border-slate-200 hover:border-slate-300 transition-all text-left group/doc shadow-sm"
                  >
                    <FileText className="w-4 h-4 text-slate-400 group-hover/doc:text-slate-600 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-slate-700 truncate">{doc.title}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">{doc.type}</p>
                    </div>
                  </button>
                ))}
              </div>
              
              <button className="w-full mt-3 py-2 border border-dashed border-slate-300 rounded-md text-sm text-slate-500 hover:bg-white hover:text-slate-700 hover:border-slate-400 flex items-center justify-center gap-2 transition-all">
                <Plus className="w-4 h-4" />
                Draft New Filing
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
