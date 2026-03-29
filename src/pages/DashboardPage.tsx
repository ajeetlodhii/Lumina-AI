import React from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Plus, MoreVertical, ExternalLink, Edit2, Trash2, Copy, Layout, Calendar, Clock } from 'lucide-react';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';

const MOCK_PROJECTS = [
  {
    id: '1',
    title: 'E-commerce Landing',
    description: 'A modern landing page for a fashion brand',
    createdAt: '2 hours ago',
    thumbnail: 'https://picsum.photos/seed/shop/400/300',
    framework: 'React',
    theme: 'Light'
  },
  {
    id: '2',
    title: 'SaaS Dashboard',
    description: 'Analytics dashboard with dark mode support',
    createdAt: '1 day ago',
    thumbnail: 'https://picsum.photos/seed/dash/400/300',
    framework: 'React',
    theme: 'Dark'
  },
  {
    id: '3',
    title: 'Login Component',
    description: 'Minimalist login form with social auth',
    createdAt: '3 days ago',
    thumbnail: 'https://picsum.photos/seed/login/400/300',
    framework: 'HTML',
    theme: 'Light'
  }
];

export default function DashboardPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = React.useState('');

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">Your Projects</h1>
            <p className="text-slate-500">Manage and edit your AI-generated UI designs.</p>
          </div>
          <button
            onClick={() => navigate('/generate')}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 active:scale-95"
          >
            <Plus size={20} />
            New Project
          </button>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search projects..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-600 font-semibold rounded-2xl hover:bg-slate-50 transition-all">
            <Filter size={20} />
            Filter
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white rounded-[32px] border border-slate-200 shadow-sm hover:shadow-2xl hover:shadow-indigo-100/50 transition-all overflow-hidden flex flex-col"
            >
              <div className="aspect-video relative overflow-hidden bg-slate-100">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button className="p-3 bg-white text-slate-900 rounded-full hover:scale-110 transition-transform shadow-lg">
                    <ExternalLink size={20} />
                  </button>
                  <button className="p-3 bg-indigo-600 text-white rounded-full hover:scale-110 transition-transform shadow-lg">
                    <Edit2 size={20} />
                  </button>
                </div>
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-indigo-600 text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm">
                    {project.framework}
                  </span>
                  <span className="px-3 py-1 bg-slate-900/80 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm">
                    {project.theme}
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {project.title}
                  </h3>
                  <button className="p-1 text-slate-400 hover:text-slate-600 transition-colors">
                    <MoreVertical size={20} />
                  </button>
                </div>
                <p className="text-slate-500 text-sm mb-6 line-clamp-2">
                  {project.description}
                </p>
                
                <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between text-slate-400 text-xs font-medium">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} />
                    {project.createdAt}
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="hover:text-indigo-600 transition-colors flex items-center gap-1">
                      <Copy size={14} />
                      Duplicate
                    </button>
                    <button className="hover:text-rose-600 transition-colors flex items-center gap-1">
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* New Project Card */}
          <button
            onClick={() => navigate('/generate')}
            className="group aspect-video md:aspect-auto h-full min-h-[300px] rounded-[32px] border-2 border-dashed border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/50 transition-all flex flex-col items-center justify-center gap-4 text-slate-400 hover:text-indigo-600"
          >
            <div className="w-16 h-16 rounded-full bg-slate-100 group-hover:bg-indigo-100 flex items-center justify-center transition-colors">
              <Plus size={32} />
            </div>
            <span className="font-bold text-lg">Create New Project</span>
          </button>
        </div>
      </div>
    </div>
  );
}
