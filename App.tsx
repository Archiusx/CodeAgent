
import React, { useState, useCallback } from 'react';
import { 
  Code2, 
  Workflow, 
  ChevronRight, 
  Loader2, 
  RefreshCcw, 
  AlertCircle,
  Sparkles,
  ArrowRightLeft,
  ListOrdered
} from 'lucide-react';
import { AppStatus, ConversionResult } from './types';
import { convertCodeToLogic } from './services/geminiService';
import MermaidChart from './components/MermaidChart';

const App: React.FC = () => {
  const [inputCode, setInputCode] = useState('');
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'algorithm' | 'flowchart'>('algorithm');

  const handleConvert = async () => {
    if (!inputCode.trim()) return;

    setStatus(AppStatus.LOADING);
    setError(null);

    try {
      const data = await convertCodeToLogic(inputCode);
      setResult(data);
      setStatus(AppStatus.SUCCESS);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unexpected error occurred.");
      setStatus(AppStatus.ERROR);
    }
  };

  const handleReset = () => {
    setInputCode('');
    setResult(null);
    setStatus(AppStatus.IDLE);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Decorative background elements */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-sky-100/50 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute top-1/2 -right-24 w-80 h-80 bg-rose-100/50 rounded-full blur-3xl opacity-60"></div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-rose-400 rounded-lg flex items-center justify-center text-white shadow-lg animate-gradient">
              <Workflow size={24} />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-600 to-rose-500">
              CodeLogic Architect
            </h1>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-sm text-slate-500 font-medium">
            <span>Analyze</span>
            <ChevronRight size={14} />
            <span>Algorithm</span>
            <ChevronRight size={14} />
            <span>Flowchart</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: Input */}
        <section className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-700 font-semibold">
              <Code2 size={20} className="text-sky-500" />
              <h2>Source Code Input</h2>
            </div>
            <button 
              onClick={handleReset}
              className="text-xs flex items-center gap-1 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <RefreshCcw size={14} />
              Reset
            </button>
          </div>

          <div className="relative group flex-1 flex flex-col">
            <textarea
              className="w-full h-[400px] lg:h-full min-h-[400px] p-6 rounded-2xl border-2 border-white shadow-xl bg-white/50 backdrop-blur-sm focus:bg-white transition-all focus:border-sky-200 focus:ring-4 focus:ring-sky-100 outline-none code-font text-sm leading-relaxed resize-none"
              placeholder="Paste your C, Java, Python, or JavaScript code here..."
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
            />
            {inputCode.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30">
                <div className="text-center">
                  <Code2 size={48} className="mx-auto mb-2 text-slate-400" />
                  <p className="text-sm">Start by pasting some logic</p>
                </div>
              </div>
            )}
          </div>

          <button
            disabled={status === AppStatus.LOADING || !inputCode.trim()}
            onClick={handleConvert}
            className={`
              relative w-full py-4 px-6 rounded-2xl font-bold text-lg shadow-xl transition-all overflow-hidden
              ${status === AppStatus.LOADING 
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                : 'bg-slate-900 text-white hover:bg-slate-800 active:scale-[0.98]'}
            `}
          >
            <div className="relative flex items-center justify-center gap-3 z-10">
              {status === AppStatus.LOADING ? (
                <>
                  <Loader2 className="animate-spin" size={24} />
                  Architecting...
                </>
              ) : (
                <>
                  <Sparkles size={24} className="text-sky-300" />
                  Generate Logic & Chart
                </>
              )}
            </div>
            {status !== AppStatus.LOADING && (
              <div className="absolute top-0 right-0 h-full w-1/2 bg-gradient-to-l from-white/10 to-transparent skew-x-12 transform translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
            )}
          </button>

          {error && (
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-3 text-rose-600 animate-in fade-in slide-in-from-top-2">
              <AlertCircle className="flex-shrink-0 mt-0.5" size={18} />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}
        </section>

        {/* Right Column: Output */}
        <section className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-700 font-semibold">
              <ArrowRightLeft size={20} className="text-rose-500" />
              <h2>Architectural Analysis</h2>
            </div>
            <div className="flex bg-slate-200/50 p-1 rounded-lg gap-1">
              <button
                onClick={() => setActiveTab('algorithm')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${activeTab === 'algorithm' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Algorithm
              </button>
              <button
                onClick={() => setActiveTab('flowchart')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${activeTab === 'flowchart' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Flowchart
              </button>
            </div>
          </div>

          <div className="flex-1 min-h-[500px] flex flex-col gap-6 bg-white/40 backdrop-blur-sm rounded-3xl border border-white p-6 shadow-2xl relative">
            {!result && status === AppStatus.IDLE && (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
                <Workflow size={64} className="mb-4 opacity-20" />
                <p className="font-medium">Analysis will appear here</p>
                <p className="text-xs mt-1">Convert code to visualize the structure</p>
              </div>
            )}

            {status === AppStatus.LOADING && (
              <div className="flex-1 flex flex-col items-center justify-center space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-sky-100 rounded-full"></div>
                  <div className="absolute top-0 w-16 h-16 border-4 border-sky-500 rounded-full border-t-transparent animate-spin"></div>
                </div>
                <div className="text-center">
                  <p className="font-semibold text-slate-600">Gemini is thinking...</p>
                  <p className="text-xs text-slate-400 mt-1">Breaking down complex logic structures</p>
                </div>
              </div>
            )}

            {result && status === AppStatus.SUCCESS && (
              <div className="flex-1 flex flex-col animate-in fade-in zoom-in-95 duration-500">
                <div className="mb-6 p-4 bg-white/80 rounded-2xl border border-white shadow-sm">
                  <div className="flex items-center gap-2 text-sky-600 mb-2">
                    <Sparkles size={16} />
                    <span className="text-xs font-bold uppercase tracking-wider">The Concept</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed italic">
                    "{result.explanation}"
                  </p>
                </div>

                {activeTab === 'algorithm' ? (
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-2 text-slate-800 font-bold mb-4">
                      <ListOrdered size={20} className="text-rose-500" />
                      <h3>Step-by-Step Algorithm</h3>
                    </div>
                    <div className="space-y-3">
                      {result.algorithm.map((step, idx) => (
                        <div key={idx} className="group flex gap-4 p-4 bg-white rounded-xl shadow-sm border border-slate-100 hover:border-sky-200 hover:shadow-md transition-all">
                          <span className="flex-shrink-0 w-8 h-8 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center font-bold text-sm">
                            {idx + 1}
                          </span>
                          <p className="text-sm text-slate-700 flex-1 leading-relaxed">
                            {step}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-slate-800 font-bold mb-4">
                      <Workflow size={20} className="text-sky-500" />
                      <h3>Visual Flowchart</h3>
                    </div>
                    <MermaidChart chart={result.flowchartMermaid} />
                    <div className="mt-4 p-3 bg-slate-50 rounded-lg text-[10px] text-slate-400 font-mono overflow-hidden whitespace-pre">
                      {result.flowchartMermaid}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>© 2024 CodeLogic Architect. Powered by Gemini AI.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-900 transition-colors">Documentation</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-900 transition-colors font-semibold text-sky-600">API Settings</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
