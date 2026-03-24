import React, { useState } from 'react';
import { LegalEditor } from '../components/LegalEditor';
import { CaptionBlock } from '../components/CaptionBlock';
import { SignatureBlock } from '../components/SignatureBlock';
import { ProofOfService } from '../components/ProofOfService';
import { TableOfAuthorities } from '../components/TableOfAuthorities';
import { TableOfContents } from '../components/TableOfContents';
import { MatterSettings } from '../components/MatterSettings';
import { mockDocuments, mockMatter } from '../store/mockData';
import { DocumentSection } from '../types';
import { Settings, List, FileText, ChevronRight, ChevronDown, Plus, Download, Save, CheckCircle2, Scale, ArrowLeft, RefreshCw, Github } from 'lucide-react';
import { PleadingPaper } from '../components/PleadingPaper';
import { AIAssistant } from '../components/AIAssistant';
import { useNavigate } from 'react-router-dom';

export function EditorPage() {
  const navigate = useNavigate();
  const [document, setDocument] = useState(mockDocuments[0]);
  const [matter, setMatter] = useState(mockMatter);
  const [activeSectionId, setActiveSectionId] = useState<string>(document.sections[0].id);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isRightSidebarOpen, setIsRightSidebarOpen] = useState(true);
  const [rightSidebarTab, setRightSidebarTab] = useState<'ai' | 'matter'>('ai');
  const [viewMode, setViewMode] = useState<'edit' | 'preview' | 'semantic'>('edit');
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date>(new Date());

  const activeSection = document.sections.find(s => s.id === activeSectionId);

  const handleSectionChange = (html: string) => {
    setDocument(prev => ({
      ...prev,
      sections: prev.sections.map(s => 
        s.id === activeSectionId ? { ...s, content: html } : s
      )
    }));
  };

  const handleRegenerate = () => {
    setIsRegenerating(true);
    setTimeout(() => {
      setIsRegenerating(false);
    }, 1500);
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setLastSaved(new Date());
    }, 1000);
  };

  const handleAddSection = () => {
    const newSectionId = `section-${Date.now()}`;
    const newSection: DocumentSection = {
      id: newSectionId,
      type: 'body',
      content: '<p>Start typing here...</p>'
    };
    setDocument(prev => ({
      ...prev,
      sections: [...prev.sections, newSection]
    }));
    setActiveSectionId(newSectionId);
  };

  const renderSectionContent = (section: DocumentSection) => {
    switch (section.type) {
      case 'caption':
        return <CaptionBlock matter={matter} documentTitle={document.title} />;
      case 'signature':
        return <SignatureBlock matter={matter} />;
      case 'proof-of-service':
        return <ProofOfService matter={matter} documentTitle={document.title} />;
      case 'toc':
        return <TableOfContents />;
      case 'toa':
        return <TableOfAuthorities />;
      case 'title':
        return (
          <div className="text-center font-bold uppercase text-[14pt] my-8 font-serif leading-[24pt]">
            {section.content}
          </div>
        );
      case 'body':
      default:
        return (
          <div 
            className="prose prose-sm sm:prose-base lg:prose-lg xl:prose-2xl max-w-none font-serif leading-[24pt]" 
            style={{ fontSize: `${mockMatter.court.fontSize}pt` }}
            dangerouslySetInnerHTML={{ __html: section.content }} 
          />
        );
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Left Sidebar - Document Structure */}
      <div className={`bg-white border-r border-slate-200 flex flex-col transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-0 overflow-hidden'}`}>
        <div className="h-14 border-b border-slate-200 flex items-center px-4 bg-slate-50 shrink-0">
          <button onClick={() => navigate('/')} className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Back to Matter</span>
          </button>
        </div>
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2">
            <List className="w-4 h-4" />
            Document Structure
          </h2>
        </div>
        <div className="flex-1 overflow-y-auto p-2">
          {document.sections.map((section, index) => (
            <button
              key={section.id}
              onClick={() => setActiveSectionId(section.id)}
              className={`w-full text-left px-3 py-2 rounded-md mb-1 text-sm flex items-center gap-2 transition-all ${
                activeSectionId === section.id 
                  ? 'bg-slate-900 text-white font-medium shadow-sm' 
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <FileText className={`w-4 h-4 ${activeSectionId === section.id ? 'opacity-100' : 'opacity-50'}`} />
              <span className="capitalize">{section.type}</span>
            </button>
          ))}
          <button 
            onClick={handleAddSection}
            className="w-full text-left px-3 py-2 rounded-md mt-2 text-sm flex items-center gap-2 text-slate-500 hover:bg-slate-100 border border-dashed border-slate-300 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Section
          </button>
        </div>
      </div>

      {/* Main Canvas */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 h-14 flex items-center justify-between px-4 shrink-0 shadow-sm z-10">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-1.5 text-slate-500 hover:bg-slate-100 rounded-md transition-colors"
            >
              <List className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-slate-900 rounded flex items-center justify-center text-white">
                <Scale className="w-3 h-3" />
              </div>
              <div>
                <h1 className="font-semibold text-slate-900 text-sm leading-tight">{document.title}</h1>
                <p className="text-[10px] text-slate-500 font-mono">{mockMatter.caseNumber}</p>
              </div>
            </div>
          </div>
          
          <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
            <button 
              onClick={() => setViewMode('edit')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${viewMode === 'edit' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Edit Mode
            </button>
            <button 
              onClick={() => setViewMode('semantic')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${viewMode === 'semantic' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Semantic Mode
            </button>
            <button 
              onClick={() => setViewMode('preview')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${viewMode === 'preview' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Court Preview
            </button>
          </div>

          <div className="flex items-center gap-2">
            <div className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full border mr-2 font-medium transition-colors ${isSaving ? 'text-amber-700 bg-amber-50 border-amber-200' : 'text-emerald-700 bg-emerald-50 border-emerald-200'}`}>
              {isSaving ? (
                <>
                  <RefreshCw className="w-3 h-3 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3 h-3" />
                  Saved {lastSaved.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </>
              )}
            </div>
            <div className="relative group">
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 shadow-sm transition-colors">
                <Download className="w-4 h-4" />
                Export
                <ChevronDown className="w-3 h-3 ml-1" />
              </button>
              <div className="absolute right-0 mt-1 w-48 bg-white rounded-md shadow-lg border border-slate-200 py-1 hidden group-hover:block z-50">
                <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">Export as PDF</button>
                <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">Export as DOCX</button>
                <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">Save to Google Drive</button>
              </div>
            </div>
            <button 
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-white bg-slate-900 rounded-md hover:bg-slate-800 shadow-sm transition-colors disabled:opacity-70"
            >
              <Save className="w-4 h-4" />
              Save
            </button>
            <button 
              onClick={() => setIsRightSidebarOpen(!isRightSidebarOpen)}
              className="p-1.5 text-slate-500 hover:bg-slate-100 rounded-md ml-1 transition-colors"
            >
              <Settings className="w-5 h-5" />
            </button>
            <a href="https://github.com/randomsoftwareguy1/pleadingformatted" target="_blank" rel="noopener noreferrer" className="p-1.5 text-slate-500 hover:bg-slate-100 rounded-md ml-1 transition-colors">
              <Github className="w-5 h-5" />
            </a>
          </div>
        </header>

        {/* Editor Area */}
        <div className="flex-1 overflow-hidden bg-slate-100 relative flex flex-col">
          {viewMode === 'edit' ? (
            activeSection ? (
              activeSection.type === 'body' || activeSection.type === 'title' ? (
                <LegalEditor 
                  content={activeSection.content} 
                  onChange={handleSectionChange}
                  fontFamily={matter.court.fontFamily}
                  fontSize={matter.court.fontSize}
                  footerText={matter.footerText}
                />
              ) : (
                <div className="flex-1 overflow-y-auto p-4 lg:p-8">
                  <div className="flex flex-col items-center justify-start min-h-full gap-6">
                    <div className="w-full max-w-[8.5in] bg-blue-50 text-blue-800 p-4 rounded-lg flex items-center justify-between shadow-sm border border-blue-200 shrink-0">
                      <div>
                        <h3 className="font-semibold text-sm">
                          {activeSection.type === 'caption' ? 'Caption Block' : 
                           activeSection.type === 'toa' ? 'Table of Authorities' : 
                           activeSection.type === 'toc' ? 'Table of Contents' : 
                           activeSection.type === 'signature' ? 'Signature Block' : 
                           activeSection.type === 'proof-of-service' ? 'Proof of Service' : 'Structured Section'}
                        </h3>
                        <p className="text-xs mt-1 opacity-80">
                          {activeSection.type === 'caption' || activeSection.type === 'signature' || activeSection.type === 'proof-of-service' 
                            ? 'This section is auto-generated from matter details. Edit properties in the sidebar.' 
                            : 'This section is automatically generated from the document content.'}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {(activeSection.type === 'toa' || activeSection.type === 'toc') && (
                          <button 
                            onClick={handleRegenerate}
                            disabled={isRegenerating}
                            className="px-4 py-2 bg-white text-blue-600 border border-blue-200 rounded-md text-xs font-medium hover:bg-blue-50 transition-colors shadow-sm disabled:opacity-70 flex items-center gap-2"
                          >
                            {isRegenerating ? (
                              <>
                                <RefreshCw className="w-3 h-3 animate-spin" />
                                Regenerating...
                              </>
                            ) : (
                              'Regenerate'
                            )}
                          </button>
                        )}
                        <button onClick={() => { setIsRightSidebarOpen(true); setRightSidebarTab('matter'); }} className="px-4 py-2 bg-blue-600 text-white rounded-md text-xs font-medium hover:bg-blue-700 transition-colors shadow-sm">
                          Matter Settings
                        </button>
                      </div>
                    </div>
                    <div className="shrink-0">
                      <PleadingPaper fontFamily={matter.court.fontFamily} fontSize={matter.court.fontSize} footerText={matter.footerText}>
                        {renderSectionContent(activeSection)}
                      </PleadingPaper>
                    </div>
                  </div>
                </div>
              )
            ) : (
              <div className="flex items-center justify-center h-full text-slate-500">
                Select a section to edit
              </div>
            )
          ) : viewMode === 'semantic' ? (
            <div className="flex-1 overflow-y-auto p-8 bg-white">
              <div className="flex justify-center min-h-full">
                <div className="max-w-3xl w-full shrink-0">
                  {activeSection ? (
                    activeSection.type === 'body' || activeSection.type === 'title' ? (
                      <LegalEditor 
                        content={activeSection.content} 
                        onChange={handleSectionChange}
                        fontFamily="system-ui, sans-serif"
                        fontSize={11}
                        hidePleadingPaper={true}
                      />
                    ) : (
                      <div className="p-8 border border-slate-200 rounded-lg bg-slate-50 shadow-sm">
                        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-6 border-b border-slate-200 pb-2">{activeSection.type} Block</h3>
                        {renderSectionContent(activeSection)}
                      </div>
                    )
                  ) : (
                    <div className="flex items-center justify-center h-full text-slate-500">
                      Select a section to edit
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto p-4 lg:p-8">
              <div className="flex justify-center min-h-full">
                <div className="shrink-0">
                  <PleadingPaper fontFamily={matter.court.fontFamily} fontSize={matter.court.fontSize} footerText={matter.footerText}>
                    <div className="flex flex-col gap-8">
                      {document.sections.map(section => (
                        <div key={section.id}>
                          {renderSectionContent(section)}
                        </div>
                      ))}
                    </div>
                  </PleadingPaper>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Sidebar - Rules & Properties */}
      <div className={`bg-white border-l border-slate-200 flex flex-col transition-all duration-300 ${isRightSidebarOpen ? 'w-80' : 'w-0 overflow-hidden shrink-0'}`}>
        <div className="h-14 border-b border-slate-200 flex bg-slate-50 shrink-0 relative">
          <button 
            onClick={() => setRightSidebarTab('ai')}
            className={`flex-1 flex items-center justify-center text-sm font-medium border-b-2 transition-colors ${rightSidebarTab === 'ai' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
          >
            AI Assistant
          </button>
          <button 
            onClick={() => setRightSidebarTab('matter')}
            className={`flex-1 flex items-center justify-center text-sm font-medium border-b-2 transition-colors ${rightSidebarTab === 'matter' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
          >
            Matter Settings
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          {rightSidebarTab === 'ai' ? (
            <div className="p-5 space-y-8">
              <AIAssistant />
              
              <div>
                <h3 className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-3">Court Profile</h3>
                <div className="bg-slate-50 border border-slate-200 rounded-md p-3">
                  <p className="text-sm font-medium text-slate-900">{matter.court.name}</p>
                  <p className="text-xs text-slate-500 mt-1">{matter.court.jurisdiction}</p>
                </div>
              </div>

              <div>
                <h3 className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-3">Document Settings</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">Line Numbering</span>
                    <span className="text-sm font-medium text-slate-900">{matter.court.lineCount}-Line</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">Font</span>
                    <span className="text-sm font-medium text-slate-900 truncate max-w-[120px]" title={matter.court.fontFamily}>
                      {matter.court.fontFamily.split(',')[0]}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">Font Size</span>
                    <span className="text-sm font-medium text-slate-900">{matter.court.fontSize}pt</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">Line Spacing</span>
                    <span className="text-sm font-medium text-slate-900">Double</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-3">Compliance Check</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                    <span className="text-slate-600 leading-tight">Margins comply with local rules (1" all around)</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                    <span className="text-slate-600 leading-tight">Caption format matches {matter.court.jurisdiction} standards</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <MatterSettings matter={matter} onChange={setMatter} />
          )}
        </div>
      </div>
    </div>
  );
}
