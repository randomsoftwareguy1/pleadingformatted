import React, { useState } from 'react';
import { Sparkles, Check, AlertTriangle, RefreshCw, FileText, ListOrdered, Wand2, Send, Bot, User } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export function AIAssistant() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', content: 'Hello! I can help you draft, format, and analyze your legal document. What would you like to do?' }
  ]);
  const [input, setInput] = useState('');

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisComplete(true);
    }, 2000);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = { 
        id: (Date.now() + 1).toString(), 
        role: 'assistant', 
        content: "I'm a prototype AI assistant. I can't process that request just yet, but I'm learning!" 
      };
      setMessages(prev => [...prev, aiMessage]);
    }, 1000);
  };

  return (
    <div className="space-y-6 flex flex-col h-full">
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-5 text-white shadow-sm relative overflow-hidden shrink-0">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Wand2 className="w-24 h-24" />
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-emerald-400" />
            <h3 className="font-semibold text-white">AI Assistant</h3>
          </div>
          
          {!analysisComplete ? (
            <div className="space-y-4">
              <p className="text-sm text-slate-300 leading-relaxed">
                Analyze this document for formatting compliance, citation accuracy, and missing components.
              </p>
              <button 
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="w-full flex items-center justify-center gap-2 bg-white text-slate-900 py-2.5 px-4 rounded-lg hover:bg-slate-100 transition-colors disabled:opacity-70 font-medium text-sm shadow-sm"
              >
                {isAnalyzing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-slate-500" />
                    Analyzing Document...
                  </>
                ) : (
                  'Run Full Analysis'
                )}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 backdrop-blur-sm">
                <h4 className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-3">Suggestions</h4>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-white">Missing Table of Authorities</p>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">Motions over 10 pages in the C.D. Cal. require a TOA.</p>
                      <button className="mt-2 text-xs bg-slate-700 text-white px-3 py-1.5 rounded-md hover:bg-slate-600 font-medium transition-colors border border-slate-600">
                        Generate TOA
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-white">Citation Format</p>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">Found 2 citations missing pincites.</p>
                      <button className="mt-2 text-xs bg-slate-700 text-white px-3 py-1.5 rounded-md hover:bg-slate-600 font-medium transition-colors border border-slate-600">
                        Review Citations
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button 
                  onClick={() => {
                    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content: 'Please format the current section according to local rules.' }]);
                    setTimeout(() => {
                      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: 'I have reviewed the section. The formatting appears to be correct and complies with local rules.' }]);
                    }, 1000);
                  }}
                  className="flex flex-col items-center justify-center gap-2 bg-slate-800/50 border border-slate-700 p-3 rounded-lg hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                >
                  <ListOrdered className="w-4 h-4" />
                  <span className="text-[10px] font-medium uppercase tracking-wider">Format Text</span>
                </button>
                <button 
                  onClick={() => {
                    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content: 'Extract all legal rules cited in this document.' }]);
                    setTimeout(() => {
                      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: 'Here are the rules I found:\n- Fed. R. Civ. P. 56\n- 28 U.S.C. § 1332' }]);
                    }, 1000);
                  }}
                  className="flex flex-col items-center justify-center gap-2 bg-slate-800/50 border border-slate-700 p-3 rounded-lg hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span className="text-[10px] font-medium uppercase tracking-wider">Extract Rules</span>
                </button>
              </div>
              
              <button 
                onClick={() => setAnalysisComplete(false)}
                className="text-xs text-slate-400 hover:text-white w-full text-center py-2 transition-colors"
              >
                Reset Analysis
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 flex flex-col bg-slate-50 border border-slate-200 rounded-xl overflow-hidden min-h-[300px]">
        <div className="bg-slate-100 border-b border-slate-200 px-4 py-3 shrink-0">
          <h4 className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Chat</h4>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map(msg => (
            <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-200 text-slate-600'}`}>
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none shadow-sm'}`}>
                {msg.content}
              </div>
            </div>
          ))}
        </div>

        <div className="p-3 bg-white border-t border-slate-200 shrink-0">
          <form onSubmit={handleSendMessage} className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask the AI assistant..."
              className="w-full pl-4 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
            />
            <button 
              type="submit"
              disabled={!input.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-indigo-600 disabled:opacity-50 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
