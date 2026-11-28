import React from 'react';
import { Link2 } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/70 py-10 px-4 sm:px-6 lg:px-8 mt-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center">
            <Link2 className="w-3.5 h-3.5 text-indigo-400" />
          </div>
          <span className="font-bold text-slate-300">SnipURL</span>
          <span>— Full-Stack URL Shortener</span>
        </div>

        {/* Badges */}
        <div className="flex items-center gap-2 flex-wrap justify-center">
          <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-400 font-mono text-[11px]">
            React 19 + Vite
          </span>
          <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-400 font-mono text-[11px]">
            Tailwind CSS
          </span>
          <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-400 font-mono text-[11px]">
            Express.js
          </span>
          <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-400 font-mono text-[11px]">
            Drizzle ORM
          </span>
          <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-400 font-mono text-[11px]">
            PostgreSQL
          </span>
        </div>

        <div className="flex items-center gap-1 text-slate-500">
          <span>Engineered for speed & elegance</span>
        </div>
      </div>
    </footer>
  );
}
