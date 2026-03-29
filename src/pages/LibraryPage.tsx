import React from 'react';
import { motion } from 'framer-motion';
import { Search, Grid, List, Plus, Eye, Copy, Layout, CreditCard, FormInput, MousePointer2, Box, Table } from 'lucide-react';
import { cn } from '../lib/utils';

const CATEGORIES = [
  { id: 'all', name: 'All Components', icon: <Grid size={18} /> },
  { id: 'nav', name: 'Navbars', icon: <Layout size={18} /> },
  { id: 'cards', name: 'Cards', icon: <CreditCard size={18} /> },
  { id: 'forms', name: 'Forms', icon: <FormInput size={18} /> },
  { id: 'buttons', name: 'Buttons', icon: <MousePointer2 size={18} /> },
  { id: 'modals', name: 'Modals', icon: <Box size={18} /> },
  { id: 'tables', name: 'Tables', icon: <Table size={18} /> },
];

const COMPONENTS = [
  { id: '1', name: 'Modern Navbar', category: 'nav', thumbnail: 'https://picsum.photos/seed/nav/300/200' },
  { id: '2', name: 'Product Card', category: 'cards', thumbnail: 'https://picsum.photos/seed/card/300/200' },
  { id: '3', name: 'Contact Form', category: 'forms', thumbnail: 'https://picsum.photos/seed/form/300/200' },
  { id: '4', name: 'Primary Button', category: 'buttons', thumbnail: 'https://picsum.photos/seed/btn/300/200' },
  { id: '5', name: 'Auth Modal', category: 'modals', thumbnail: 'https://picsum.photos/seed/modal/300/200' },
  { id: '6', name: 'Data Table', category: 'tables', thumbnail: 'https://picsum.photos/seed/table/300/200' },
];

export default function LibraryPage() {
  const [activeCategory, setActiveCategory] = React.useState('all');
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredComponents = COMPONENTS.filter(c => 
    (activeCategory === 'all' || c.category === activeCategory) &&
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Component Library</h1>
          <p className="text-slate-600">Browse and use pre-built UI components in your projects.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Categories */}
          <aside className="w-full lg:w-64 shrink-0">
            <div className="bg-white rounded-3xl border border-slate-200 p-4 sticky top-24">
              <div className="space-y-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                      activeCategory === cat.id 
                        ? "bg-indigo-600 text-white shadow-md shadow-indigo-100" 
                        : "text-slate-600 hover:bg-slate-50"
                    )}
                  >
                    {cat.icon}
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 space-y-8">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Search components..."
                className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all shadow-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Components Grid */}
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredComponents.map((comp, idx) => (
                <motion.div
                  key={comp.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  className="group bg-white rounded-3xl border border-slate-200 overflow-hidden hover:shadow-xl hover:shadow-indigo-100/50 transition-all"
                >
                  <div className="aspect-[4/3] relative bg-slate-100 overflow-hidden">
                    <img
                      src={comp.thumbnail}
                      alt={comp.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <button className="px-4 py-2 bg-white text-slate-900 rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-slate-50 transition-all">
                        <Eye size={14} />
                        Preview
                      </button>
                      <button className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all">
                        <Plus size={14} />
                        Add
                      </button>
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <h3 className="font-bold text-slate-900">{comp.name}</h3>
                    <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
                      <Copy size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
