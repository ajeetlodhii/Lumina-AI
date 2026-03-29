import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Zap, Layout, Code, MousePointer2, ArrowRight, Github, Twitter, Linkedin } from 'lucide-react';
import { cn } from '../lib/utils';

const EXAMPLE_PROMPTS = [
  "E-commerce landing page with a modern aesthetic",
  "Admin dashboard for a SaaS platform",
  "Minimalist login form with social auth",
  "Portfolio website for a creative designer",
  "Pricing section with three tiers and toggle",
];

const FEATURES = [
  {
    icon: <Sparkles className="text-indigo-600" size={24} />,
    title: "AI UI Generation",
    description: "Turn your ideas into functional React and Tailwind CSS components in seconds."
  },
  {
    icon: <Zap className="text-amber-500" size={24} />,
    title: "Live Preview",
    description: "See your generated UI instantly and interact with it in real-time."
  },
  {
    icon: <Code className="text-emerald-500" size={24} />,
    title: "Code Export",
    description: "Export your designs to JSX, HTML, or JSON with a single click."
  },
  {
    icon: <MousePointer2 className="text-rose-500" size={24} />,
    title: "Drag & Drop Editor",
    description: "Fine-tune your designs with our intuitive visual editor."
  }
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [prompt, setPrompt] = React.useState('');

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      navigate('/generate', { state: { initialPrompt: prompt } });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-indigo-100/50 to-transparent rounded-full blur-3xl -z-10" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-100/50 rounded-full blur-3xl -z-10" />
        
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-sm font-semibold mb-6 border border-indigo-100">
              <Sparkles size={16} />
              AI-Powered UI Generation
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]">
              Generate UI with <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">AI</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Transform your ideas into production-ready React components in seconds. 
              The ultimate tool for developers and designers to build faster.
            </p>

            <form onSubmit={handleGenerate} className="max-w-2xl mx-auto relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
              <div className="relative flex flex-col md:flex-row gap-3 p-2 bg-white rounded-2xl border border-slate-200 shadow-xl shadow-indigo-100/50">
                <input
                  type="text"
                  placeholder="Describe the UI you want to build..."
                  className="flex-1 px-4 py-4 text-lg bg-transparent border-none focus:ring-0 outline-none text-slate-800 placeholder:text-slate-400"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 active:scale-95 flex items-center justify-center gap-2"
                >
                  Generate UI
                  <ArrowRight size={20} />
                </button>
              </div>
            </form>
          </motion.div>

          {/* Example Prompts */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-12 flex flex-wrap justify-center gap-3"
          >
            <span className="text-sm font-medium text-slate-400 w-full mb-2">Try these:</span>
            {EXAMPLE_PROMPTS.map((p) => (
              <button
                key={p}
                onClick={() => setPrompt(p)}
                className="px-4 py-2 bg-white border border-slate-200 rounded-full text-sm text-slate-600 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50 transition-all shadow-sm"
              >
                {p}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Everything you need to build faster</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Our AI engine understands your requirements and generates clean, modular code that you can use directly in your projects.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map((feature, idx) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-indigo-200 hover:bg-white hover:shadow-xl hover:shadow-indigo-100/50 transition-all group"
              >
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Demo Preview (Placeholder) */}
      <section className="py-24 px-6 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent opacity-50" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                See the magic in <span className="text-indigo-400">real-time</span>
              </h2>
              <p className="text-xl text-slate-400 mb-10 leading-relaxed">
                Watch as Lumina UI generates complex layouts, forms, and dashboards from simple text descriptions. 
                No more starting from a blank page.
              </p>
              <ul className="space-y-4 mb-10">
                {['Responsive by default', 'Accessible components', 'Clean Tailwind CSS', 'Instant preview'].map(item => (
                  <li key={item} className="flex items-center gap-3 text-slate-300">
                    <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                      <ArrowRight size={14} />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => navigate('/generate')}
                className="px-8 py-4 bg-white text-indigo-900 font-bold rounded-xl hover:bg-indigo-50 transition-all flex items-center gap-2"
              >
                Start Building Now
                <ArrowRight size={20} />
              </button>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-indigo-500/20 rounded-[40px] blur-2xl" />
              <div className="relative aspect-video bg-slate-800 rounded-3xl border border-slate-700 shadow-2xl overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-8 bg-slate-700/50 flex items-center px-4 gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                </div>
                <div className="p-8 pt-12 h-full flex flex-col justify-center items-center text-center">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.05, 1],
                      rotate: [0, 1, 0]
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="w-full max-w-md p-6 bg-slate-900 rounded-2xl border border-slate-700 shadow-xl"
                  >
                    <div className="h-4 w-1/2 bg-slate-800 rounded mb-4" />
                    <div className="h-20 w-full bg-slate-800 rounded mb-4" />
                    <div className="flex gap-2">
                      <div className="h-10 flex-1 bg-indigo-600 rounded-lg" />
                      <div className="h-10 flex-1 bg-slate-700 rounded-lg" />
                    </div>
                  </motion.div>
                  <p className="mt-8 text-slate-500 font-mono text-sm">Generating UI components...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
                  <Sparkles size={18} />
                </div>
                <span className="text-xl font-bold text-slate-900">Lumina UI</span>
              </div>
              <p className="text-slate-500 max-w-xs mb-8">
                The next generation of UI development. Build beautiful interfaces with the power of AI.
              </p>
              <div className="flex gap-4">
                <a href="#" className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><Github size={20} /></a>
                <a href="#" className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><Twitter size={20} /></a>
                <a href="#" className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><Linkedin size={20} /></a>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Product</h4>
              <ul className="space-y-4 text-slate-500">
                <li><a href="#" className="hover:text-indigo-600">Features</a></li>
                <li><a href="#" className="hover:text-indigo-600">Pricing</a></li>
                <li><a href="#" className="hover:text-indigo-600">Library</a></li>
                <li><a href="#" className="hover:text-indigo-600">API</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Company</h4>
              <ul className="space-y-4 text-slate-500">
                <li><a href="#" className="hover:text-indigo-600">About</a></li>
                <li><a href="#" className="hover:text-indigo-600">Blog</a></li>
                <li><a href="#" className="hover:text-indigo-600">Careers</a></li>
                <li><a href="#" className="hover:text-indigo-600">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-sm">
            <p>© 2026 Lumina UI. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-indigo-600">Privacy Policy</a>
              <a href="#" className="hover:text-indigo-600">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
