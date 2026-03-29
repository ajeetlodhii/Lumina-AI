import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Monitor, Tablet, Smartphone, Code, Eye, FileJson, 
  Copy, Download, RefreshCw, Wand2, ArrowLeft, 
  Check, Info, Sparkles, Send
} from 'lucide-react';
import { cn } from '../lib/utils';
import { generateUI, editUI, GeneratedUI } from '../services/gemini';

export default function UIGenerationPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { prompt, config } = location.state || {};

  const [isLoading, setIsLoading] = React.useState(true);
  const [generatedUI, setGeneratedUI] = React.useState<GeneratedUI | null>(null);
  const [activeTab, setActiveTab] = React.useState<'preview' | 'code' | 'explanation'>('preview');
  const [codeTab, setCodeTab] = React.useState<'jsx' | 'html' | 'json'>('jsx');
  const [viewMode, setViewMode] = React.useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [editPrompt, setEditPrompt] = React.useState('');
  const [isEditing, setIsEditing] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!prompt) {
      navigate('/generate');
      return;
    }
    handleGenerate();
  }, [prompt]);

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      const result = await generateUI(prompt, config);
      setGeneratedUI(result);
    } catch (error) {
      console.error("Generation failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editPrompt.trim() || !generatedUI) return;
    setIsEditing(true);
    try {
      const result = await editUI(generatedUI.jsx, editPrompt);
      setGeneratedUI(result);
      setEditPrompt('');
    } catch (error) {
      console.error("Edit failed:", error);
    } finally {
      setIsEditing(false);
    }
  };

  const handleCopy = () => {
    if (!generatedUI) return;
    const text = codeTab === 'jsx' ? generatedUI.jsx : codeTab === 'html' ? generatedUI.html : JSON.stringify(generatedUI.json, null, 2);
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6 text-center">
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center text-white mb-8 shadow-2xl shadow-indigo-500/20"
        >
          <Sparkles size={40} />
        </motion.div>
        <h2 className="text-3xl font-bold text-white mb-4">Generating your UI...</h2>
        <p className="text-slate-400 max-w-md mx-auto mb-12">
          Our AI is crafting the perfect design based on your prompt. This usually takes a few seconds.
        </p>
        <div className="w-64 h-2 bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 5, ease: "linear" }}
            className="h-full bg-indigo-500"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-slate-50 flex flex-col overflow-hidden">
      {/* Header */}
      <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/generate')}
            className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="h-6 w-px bg-slate-200" />
          <h1 className="font-bold text-slate-900 truncate max-w-[300px]">{prompt}</h1>
        </div>

        <div className="flex items-center gap-2">
          <div className="bg-slate-100 p-1 rounded-xl flex gap-1 mr-4">
            {[
              { id: 'desktop', icon: <Monitor size={16} /> },
              { id: 'tablet', icon: <Tablet size={16} /> },
              { id: 'mobile', icon: <Smartphone size={16} /> },
            ].map((mode) => (
              <button
                key={mode.id}
                onClick={() => setViewMode(mode.id as any)}
                className={cn(
                  "p-2 rounded-lg transition-all",
                  viewMode === mode.id ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
                )}
              >
                {mode.icon}
              </button>
            ))}
          </div>
          
          <button
            onClick={handleGenerate}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-all"
          >
            <RefreshCw size={18} />
            Regenerate
          </button>
          
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100">
            <Download size={18} />
            Export
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden">
        {/* Left: Preview */}
        <div className="flex-1 bg-slate-200 p-8 flex items-center justify-center overflow-auto relative">
          <div className={cn(
            "bg-white shadow-2xl transition-all duration-500 overflow-hidden rounded-xl",
            viewMode === 'desktop' ? "w-full h-full" : viewMode === 'tablet' ? "w-[768px] h-[1024px] max-h-full" : "w-[375px] h-[667px] max-h-full"
          )}>
            {/* Simple iframe preview for HTML/CSS */}
            <iframe
              title="UI Preview"
              className="w-full h-full border-none"
              srcDoc={`
                <!DOCTYPE html>
                <html>
                  <head>
                    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
                    <style>${generatedUI?.css}</style>
                  </head>
                  <body class="bg-white">
                    ${generatedUI?.html}
                  </body>
                </html>
              `}
            />
          </div>
        </div>

        {/* Right: Code Panel */}
        <div className="w-[500px] bg-slate-900 border-l border-slate-800 flex flex-col shrink-0">
          <div className="flex border-b border-slate-800">
            {[
              { id: 'preview', label: 'Preview', icon: <Eye size={16} /> },
              { id: 'code', label: 'Code', icon: <Code size={16} /> },
              { id: 'explanation', label: 'Info', icon: <Info size={16} /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "flex-1 py-4 text-sm font-semibold flex items-center justify-center gap-2 transition-colors",
                  activeTab === tab.id ? "text-white border-b-2 border-indigo-500 bg-slate-800/50" : "text-slate-500 hover:text-slate-300"
                )}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-auto p-6">
            <AnimatePresence mode="wait">
              {activeTab === 'code' && (
                <motion.div
                  key="code"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="h-full flex flex-col"
                >
                  <div className="flex gap-2 mb-4 bg-slate-800 p-1 rounded-xl">
                    {[
                      { id: 'jsx', label: 'JSX' },
                      { id: 'html', label: 'HTML' },
                      { id: 'json', label: 'JSON' },
                    ].map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setCodeTab(t.id as any)}
                        className={cn(
                          "flex-1 py-2 text-xs font-bold rounded-lg transition-all",
                          codeTab === t.id ? "bg-slate-700 text-white shadow-sm" : "text-slate-500 hover:text-slate-300"
                        )}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                  
                  <div className="flex-1 bg-slate-950 rounded-2xl p-4 font-mono text-sm text-indigo-300 overflow-auto relative group">
                    <button
                      onClick={handleCopy}
                      className="absolute top-4 right-4 p-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white transition-all opacity-0 group-hover:opacity-100"
                    >
                      {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
                    </button>
                    <pre className="whitespace-pre-wrap">
                      {codeTab === 'jsx' ? generatedUI?.jsx : codeTab === 'html' ? generatedUI?.html : JSON.stringify(generatedUI?.json, null, 2)}
                    </pre>
                  </div>
                </motion.div>
              )}

              {activeTab === 'explanation' && (
                <motion.div
                  key="explanation"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="p-6 bg-slate-800/50 rounded-2xl border border-slate-700">
                    <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                      <Info size={18} className="text-indigo-400" />
                      Design Choices
                    </h3>
                    <p className="text-slate-400 leading-relaxed text-sm">
                      {generatedUI?.explanation}
                    </p>
                  </div>
                  
                  <div className="p-6 bg-indigo-500/10 rounded-2xl border border-indigo-500/20">
                    <h3 className="text-indigo-300 font-bold mb-2 text-sm">Tech Stack</h3>
                    <div className="flex flex-wrap gap-2">
                      {['React', 'Tailwind CSS', 'Lucide Icons', 'Framer Motion'].map(tech => (
                        <span key={tech} className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'preview' && (
                <motion.div
                  key="preview-info"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="h-full flex flex-col justify-center items-center text-center p-8"
                >
                  <div className="w-16 h-16 bg-indigo-600/20 rounded-2xl flex items-center justify-center text-indigo-400 mb-6">
                    <Eye size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Live Preview Active</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    You are currently viewing the live interactive preview of your generated UI. 
                    Use the responsive toggles at the top to test different screen sizes.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* AI Edit Input */}
          <div className="p-6 bg-slate-900 border-t border-slate-800">
            <form onSubmit={handleEdit} className="relative">
              <input
                type="text"
                placeholder="Ask AI to edit this UI..."
                className="w-full pl-4 pr-12 py-3 bg-slate-800 border border-slate-700 rounded-xl text-sm text-white placeholder:text-slate-500 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                value={editPrompt}
                onChange={(e) => setEditPrompt(e.target.value)}
              />
              <button
                type="submit"
                disabled={isEditing || !editPrompt.trim()}
                className="absolute right-2 top-1.5 p-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all disabled:opacity-50"
              >
                {isEditing ? <RefreshCw size={18} className="animate-spin" /> : <Send size={18} />}
              </button>
            </form>
            <div className="mt-3 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
              {["Make it dark theme", "Add a navbar", "Change colors to blue"].map(suggestion => (
                <button
                  key={suggestion}
                  onClick={() => setEditPrompt(suggestion)}
                  className="whitespace-nowrap px-3 py-1.5 bg-slate-800 text-slate-400 rounded-lg text-xs hover:text-white hover:bg-slate-700 transition-all"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
