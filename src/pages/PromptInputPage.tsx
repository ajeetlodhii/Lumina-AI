import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Settings, Layout, Monitor, Tablet, Smartphone, Palette, Code2, Zap, Wand2, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

const SUGGESTIONS = [
  "Modern SaaS landing page with hero, features, and pricing",
  "Admin dashboard for an e-commerce platform with charts",
  "User profile page with activity feed and settings",
  "Contact form with validation and success state",
  "Pricing table with monthly/yearly toggle",
];

export default function PromptInputPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [prompt, setPrompt] = React.useState(location.state?.initialPrompt || '');
  const [isEnhancing, setIsEnhancing] = React.useState(false);

  const [config, setConfig] = React.useState({
    theme: 'light',
    framework: 'react',
    complexity: 'intermediate',
    deviceType: 'desktop',
    animations: true,
    forms: true,
    charts: false,
  });

  const handleEnhance = async () => {
    if (!prompt.trim()) return;
    setIsEnhancing(true);
    try {
      // In a real app, call the enhancePrompt service
      // For now, simulate it
      await new Promise(r => setTimeout(r, 1000));
      setPrompt(prev => `A highly professional and modern ${prev} with a clean aesthetic, responsive layout, and interactive elements using Tailwind CSS.`);
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleGenerate = () => {
    if (prompt.trim()) {
      navigate('/generation', { state: { prompt, config } });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
              <Sparkles size={24} />
            </div>
            What are we building today?
          </h1>
          <p className="text-lg text-slate-600">
            Describe your UI in detail or use one of our suggestions to get started.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Input Area */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-indigo-100/50 overflow-hidden">
              <div className="p-6">
                <textarea
                  className="w-full h-64 p-4 text-xl bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 placeholder:text-slate-400 resize-none transition-all"
                  placeholder="Describe your UI... (e.g., A modern landing page for a coffee shop with a hero section, menu, and contact form)"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                />
                
                <div className="mt-4 flex items-center justify-between">
                  <button
                    onClick={handleEnhance}
                    disabled={isEnhancing || !prompt.trim()}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Wand2 size={18} className={cn(isEnhancing && "animate-spin")} />
                    {isEnhancing ? 'Enhancing...' : 'Enhance Prompt'}
                  </button>
                  <span className="text-xs text-slate-400 font-mono">
                    {prompt.length} characters
                  </span>
                </div>
              </div>
            </div>

            {/* Suggestions */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider ml-2">Suggestions</h3>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => setPrompt(s)}
                    className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm text-slate-600 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50 transition-all shadow-sm"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Configuration Panel */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-indigo-100/50 p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Settings size={20} className="text-indigo-600" />
                Configuration
              </h3>

              <div className="space-y-6">
                {/* Theme */}
                <div>
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 block">Theme</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['light', 'dark'].map((t) => (
                      <button
                        key={t}
                        onClick={() => setConfig({ ...config, theme: t })}
                        className={cn(
                          "px-4 py-2 rounded-xl text-sm font-medium border transition-all flex items-center justify-center gap-2",
                          config.theme === t 
                            ? "bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-100" 
                            : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300"
                        )}
                      >
                        <Palette size={16} />
                        {t.charAt(0).toUpperCase() + t.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Framework */}
                <div>
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 block">Framework</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['react', 'html'].map((f) => (
                      <button
                        key={f}
                        onClick={() => setConfig({ ...config, framework: f })}
                        className={cn(
                          "px-4 py-2 rounded-xl text-sm font-medium border transition-all flex items-center justify-center gap-2",
                          config.framework === f 
                            ? "bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-100" 
                            : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300"
                        )}
                      >
                        <Code2 size={16} />
                        {f.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Device Type */}
                <div>
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 block">Device Type</label>
                  <div className="flex gap-2">
                    {[
                      { id: 'desktop', icon: <Monitor size={16} /> },
                      { id: 'tablet', icon: <Tablet size={16} /> },
                      { id: 'mobile', icon: <Smartphone size={16} /> },
                    ].map((d) => (
                      <button
                        key={d.id}
                        onClick={() => setConfig({ ...config, deviceType: d.id })}
                        className={cn(
                          "flex-1 px-3 py-2 rounded-xl text-sm font-medium border transition-all flex items-center justify-center gap-2",
                          config.deviceType === d.id 
                            ? "bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-100" 
                            : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300"
                        )}
                      >
                        {d.icon}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Complexity */}
                <div>
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 block">Complexity</label>
                  <select
                    value={config.complexity}
                    onChange={(e) => setConfig({ ...config, complexity: e.target.value })}
                    className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm text-slate-600 outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="basic">Basic</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>

                <hr className="border-slate-100" />

                {/* Advanced Toggles */}
                <div className="space-y-4">
                  {[
                    { id: 'animations', label: 'Animations', icon: <Zap size={16} /> },
                    { id: 'forms', label: 'Include Forms', icon: <Layout size={16} /> },
                    { id: 'charts', label: 'Data Charts', icon: <Monitor size={16} /> },
                  ].map((opt) => (
                    <div key={opt.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-slate-600 text-sm font-medium">
                        {opt.icon}
                        {opt.label}
                      </div>
                      <button
                        onClick={() => setConfig({ ...config, [opt.id]: !config[opt.id] })}
                        className={cn(
                          "w-10 h-6 rounded-full relative transition-all duration-300",
                          config[opt.id] ? "bg-indigo-600" : "bg-slate-200"
                        )}
                      >
                        <div className={cn(
                          "absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300",
                          config[opt.id] ? "left-5" : "left-1"
                        )} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={!prompt.trim()}
                className="w-full mt-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Generate UI
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
