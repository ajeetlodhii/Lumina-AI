import React from 'react';
import { motion } from 'framer-motion';
import { 
  Monitor, Tablet, Smartphone, 
  Undo, Redo, Save, Play, 
  Settings, Layers, Palette, Type, 
  Plus, Search, MousePointer2, 
  ChevronLeft, ChevronRight,
  Sparkles, Box, Layout
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function LiveEditorPage() {
  const [activePanel, setActivePanel] = React.useState<'styles' | 'components' | 'layers'>('styles');
  const [viewMode, setViewMode] = React.useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  return (
    <div className="h-screen bg-slate-900 flex flex-col overflow-hidden">
      {/* Header */}
      <header className="h-14 bg-slate-800 border-b border-slate-700 px-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-indigo-400 font-bold">
            <Sparkles size={18} />
            Lumina Editor
          </div>
          <div className="h-4 w-px bg-slate-700 mx-2" />
          <div className="flex gap-1">
            <button className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-700 transition-all">
              <Undo size={16} />
            </button>
            <button className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-700 transition-all">
              <Redo size={16} />
            </button>
          </div>
        </div>

        <div className="bg-slate-900 p-1 rounded-lg flex gap-1">
          {[
            { id: 'desktop', icon: <Monitor size={14} /> },
            { id: 'tablet', icon: <Tablet size={14} /> },
            { id: 'mobile', icon: <Smartphone size={14} /> },
          ].map((mode) => (
            <button
              key={mode.id}
              onClick={() => setViewMode(mode.id as any)}
              className={cn(
                "p-1.5 rounded transition-all",
                viewMode === mode.id ? "bg-slate-700 text-white shadow-sm" : "text-slate-500 hover:text-slate-300"
              )}
            >
              {mode.icon}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button className="px-3 py-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors">
            Preview
          </button>
          <button className="px-4 py-1.5 bg-indigo-600 text-white text-xs font-bold rounded-lg hover:bg-indigo-700 transition-all flex items-center gap-2">
            <Save size={14} />
            Save Changes
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Components/Layers */}
        <aside className="w-64 bg-slate-800 border-r border-slate-700 flex flex-col shrink-0">
          <div className="flex border-b border-slate-700">
            <button
              onClick={() => setActivePanel('components')}
              className={cn(
                "flex-1 py-3 text-[10px] font-bold uppercase tracking-wider flex flex-col items-center gap-1 transition-all",
                activePanel === 'components' ? "text-indigo-400 border-b-2 border-indigo-400" : "text-slate-500 hover:text-slate-300"
              )}
            >
              <Plus size={16} />
              Add
            </button>
            <button
              onClick={() => setActivePanel('layers')}
              className={cn(
                "flex-1 py-3 text-[10px] font-bold uppercase tracking-wider flex flex-col items-center gap-1 transition-all",
                activePanel === 'layers' ? "text-indigo-400 border-b-2 border-indigo-400" : "text-slate-500 hover:text-slate-300"
              )}
            >
              <Layers size={16} />
              Layers
            </button>
          </div>

          <div className="flex-1 overflow-auto p-4">
            {activePanel === 'components' ? (
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                  <input
                    type="text"
                    placeholder="Search components..."
                    className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {['Navbar', 'Hero', 'Card', 'Button', 'Input', 'Footer'].map(item => (
                    <div key={item} className="p-3 bg-slate-900 border border-slate-700 rounded-xl text-[10px] font-bold text-slate-400 hover:text-white hover:border-indigo-500 cursor-move transition-all flex flex-col items-center gap-2">
                      <Box size={20} />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                {['Page Wrapper', 'Navigation', 'Hero Section', 'Features Grid', 'Footer'].map((layer, i) => (
                  <div key={layer} className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-700 text-xs text-slate-400 cursor-pointer group">
                    <ChevronRight size={14} className="group-hover:text-white" />
                    <Layout size={14} />
                    {layer}
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>

        {/* Canvas Area */}
        <div className="flex-1 bg-slate-950 p-12 flex items-center justify-center overflow-auto relative">
          {/* Grid Background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />
          
          <div className={cn(
            "bg-white shadow-2xl transition-all duration-500 relative group",
            viewMode === 'desktop' ? "w-full h-full" : viewMode === 'tablet' ? "w-[768px] h-[1024px] max-h-full" : "w-[375px] h-[667px] max-h-full"
          )}>
            {/* Simulated Canvas Content */}
            <div className="p-8">
              <div className="border-2 border-transparent hover:border-indigo-500 p-4 rounded-lg transition-all relative">
                <h1 className="text-4xl font-bold text-slate-900">Your AI Generated UI</h1>
                <div className="absolute -top-3 -right-3 bg-indigo-600 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                  <MousePointer2 size={12} />
                </div>
              </div>
              <div className="mt-8 border-2 border-transparent hover:border-indigo-500 p-4 rounded-lg transition-all">
                <p className="text-slate-600">This is a live editable preview. Drag components from the left and edit styles on the right.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Style Editor */}
        <aside className="w-72 bg-slate-800 border-l border-slate-700 flex flex-col shrink-0">
          <div className="p-4 border-b border-slate-700 flex items-center justify-between">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Styles</h3>
            <Settings size={14} className="text-slate-500" />
          </div>

          <div className="flex-1 overflow-auto p-4 space-y-8">
            {/* Layout */}
            <section>
              <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Layout size={12} />
                Layout
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] text-slate-400">Width</label>
                  <input type="text" defaultValue="100%" className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-xs text-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-slate-400">Height</label>
                  <input type="text" defaultValue="Auto" className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-xs text-white" />
                </div>
              </div>
            </section>

            {/* Typography */}
            <section>
              <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Type size={12} />
                Typography
              </h4>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] text-slate-400">Font Family</label>
                  <select className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-xs text-white">
                    <option>Inter</option>
                    <option>Roboto</option>
                    <option>System Sans</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-slate-400">Size</label>
                    <input type="text" defaultValue="16px" className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-xs text-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-slate-400">Weight</label>
                    <select className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-xs text-white">
                      <option>Regular</option>
                      <option>Medium</option>
                      <option>Bold</option>
                    </select>
                  </div>
                </div>
              </div>
            </section>

            {/* Colors */}
            <section>
              <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Palette size={12} />
                Appearance
              </h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] text-slate-400">Background</label>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-slate-500">#FFFFFF</span>
                    <div className="w-6 h-6 rounded border border-slate-600 bg-white cursor-pointer" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <label className="text-[10px] text-slate-400">Text Color</label>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-slate-500">#0F172A</span>
                    <div className="w-6 h-6 rounded border border-slate-600 bg-slate-900 cursor-pointer" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-slate-400">Border Radius</label>
                  <div className="flex items-center gap-4">
                    <input type="range" className="flex-1 accent-indigo-500" />
                    <span className="text-[10px] text-slate-500 w-8">8px</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </aside>
      </main>
    </div>
  );
}
