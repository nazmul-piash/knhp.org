import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Globe,
  LayoutGrid,
  List,
  Search,
  X
} from 'lucide-react';
import { motion } from 'framer-motion';
import { AppCategory, PORTFOLIO_DATA } from './portfolioData';

interface ArchivePageProps {
  onBackHome: (targetSection?: string) => void;
}

const CATEGORIES: Array<'All' | AppCategory> = [
  'All',
  'AI & Knowledge',
  'Business & Portals',
  'Language & Community',
  'FinTech & Tools',
  'Productivity & Systems',
  'Lifestyle & Commerce'
];

export default function ArchivePage({ onBackHome }: ArchivePageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | AppCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredApps = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PORTFOLIO_DATA.deployedApps.filter((app) => {
      const matchesCategory =
        selectedCategory === 'All' || app.category === selectedCategory;
      const matchesSearch =
        !query ||
        app.title.toLowerCase().includes(query) ||
        app.domain.toLowerCase().includes(query) ||
        app.description.toLowerCase().includes(query) ||
        app.context.toLowerCase().includes(query) ||
        app.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <main className="pt-32 pb-28 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Back Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mb-12"
        >
          <button
            type="button"
            onClick={() => onBackHome('work')}
            className="inline-flex items-center gap-2.5 text-sm font-medium text-zinc-400 hover:text-cyan-400 transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-md py-1"
          >
            <ArrowLeft
              size={16}
              className="group-hover:-translate-x-1 transition-transform"
            />
            <span>Back to Selected Work</span>
          </button>
        </motion.div>

        {/* Page Header */}
        <motion.header
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/10"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-cyan-400 mb-4">
              Netlify Deployments Directory
            </p>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-balance leading-[1.08]">
              Extended Project Archive.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-zinc-400 font-light leading-relaxed max-w-xl">
              A curated directory of live web applications, advisor portals, language tools, and AI workspaces built and deployed across diverse domains.
            </p>
          </div>

          <div className="flex items-center gap-8 text-sm text-zinc-400 shrink-0 tabular-nums">
            <div>
              <p className="text-2xl font-bold text-white">
                {PORTFOLIO_DATA.deployedApps.length}
              </p>
              <p className="text-xs text-zinc-500 mt-0.5">Live Apps</p>
            </div>
            <div className="h-8 w-px bg-white/10" aria-hidden="true" />
            <div>
              <p className="text-2xl font-bold text-white">
                {new Set(PORTFOLIO_DATA.deployedApps.map((a) => a.category)).size}
              </p>
              <p className="text-xs text-zinc-500 mt-0.5">Categories</p>
            </div>
          </div>
        </motion.header>

        {/* Toolbar: Search, Filter & View Switch */}
        <div className="py-8 flex flex-col gap-6 border-b border-white/5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search */}
            <div className="relative w-full md:max-w-sm">
              <Search
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by app name, domain, or topic..."
                aria-label="Search deployed applications"
                className="w-full bg-white/[0.04] border border-white/10 rounded-xl pl-11 pr-10 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-cyan-500/60 focus:bg-white/[0.06] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white p-1 cursor-pointer"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* View Toggle */}
            <div className="flex items-center justify-between md:justify-end gap-4">
              <span className="text-xs text-zinc-500 tabular-nums">
                Showing {filteredApps.length} of {PORTFOLIO_DATA.deployedApps.length}
              </span>
              <div
                className="inline-flex items-center p-1 rounded-xl bg-white/[0.04] border border-white/10"
                role="group"
                aria-label="View layout"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-cyan-500 text-black font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <LayoutGrid size={14} />
                  <span>Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-cyan-500 text-black font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <List size={14} />
                  <span>Index</span>
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Category Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((category) => {
              const count =
                category === 'All'
                  ? PORTFOLIO_DATA.deployedApps.length
                  : PORTFOLIO_DATA.deployedApps.filter((a) => a.category === category)
                      .length;
              const isActive = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-black font-semibold'
                      : 'bg-white/[0.04] text-zinc-400 hover:bg-white/[0.08] hover:text-white border border-white/5'
                  }`}
                >
                  {category}{' '}
                  <span
                    className={`ml-1 tabular-nums ${
                      isActive ? 'text-zinc-700' : 'text-zinc-500'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Grid or Index Table */}
        {filteredApps.length === 0 ? (
          <div className="my-16 p-14 rounded-3xl glass-panel text-center max-w-lg mx-auto">
            <Globe size={32} className="mx-auto text-zinc-500 mb-4" />
            <h2 className="text-lg font-semibold text-white mb-2">
              No applications matched
            </h2>
            <p className="text-sm text-zinc-400 font-light mb-6">
              Adjust your search term or reset the category filter to browse all deployed applications.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 rounded-xl bg-cyan-500 text-black text-xs font-semibold hover:bg-cyan-400 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="pt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredApps.map((app, i) => (
              <motion.a
                key={app.id}
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(i * 0.03, 0.25) }}
                className="group glass-card p-8 rounded-[1.75rem] flex flex-col justify-between min-h-[250px]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs text-zinc-500 mb-5">
                    <span className="font-mono tabular-nums text-cyan-400">
                      {app.index}
                    </span>
                    <span className="font-mono truncate">{app.domain}</span>
                  </div>

                  <h2 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors mb-2.5">
                    {app.title}
                  </h2>

                  <p className="text-xs text-zinc-500 mb-4">{app.context}</p>

                  <p className="text-sm text-zinc-400 font-light leading-relaxed">
                    {app.description}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-white/5 flex items-center justify-between text-xs">
                  <span className="text-zinc-500">{app.category}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-cyan-400 group-hover:translate-x-0.5 transition-transform">
                    Open Site <ArrowUpRight size={14} />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        ) : (
          <div className="pt-6 divide-y divide-white/5 border-b border-white/5">
            {filteredApps.map((app, i) => (
              <motion.a
                key={app.id}
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: Math.min(i * 0.02, 0.2) }}
                className="group py-6 px-4 -mx-4 rounded-2xl hover:bg-white/[0.03] transition-colors grid grid-cols-1 md:grid-cols-12 gap-4 md:items-center"
              >
                <div className="md:col-span-4 flex items-baseline gap-4">
                  <span className="text-xs font-mono tabular-nums text-cyan-400 shrink-0">
                    {app.index}
                  </span>
                  <div>
                    <h2 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors">
                      {app.title}
                    </h2>
                    <p className="text-xs text-zinc-500 mt-0.5">{app.context}</p>
                  </div>
                </div>

                <div className="md:col-span-5 text-sm text-zinc-400 font-light">
                  {app.description}
                </div>

                <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4">
                  <span className="text-xs font-mono text-zinc-500 truncate">
                    {app.domain}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 shrink-0">
                    Visit <ArrowUpRight size={14} />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        )}

        {/* Bottom Cross-Navigation Banner */}
        <section className="mt-20 glass-panel rounded-[2rem] p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Want to discuss an architecture or build?
            </h2>
            <p className="text-sm text-zinc-400 font-light">
              Return to the main profile or reach out directly for backend consulting and collaborations.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onBackHome('work')}
              className="px-6 py-3 rounded-xl glass-panel text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              Back to Portfolio
            </button>
            <button
              type="button"
              onClick={() => onBackHome('contact')}
              className="px-6 py-3 rounded-xl bg-white text-black text-sm font-bold hover:bg-cyan-400 transition-colors cursor-pointer"
            >
              Get in Touch
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
