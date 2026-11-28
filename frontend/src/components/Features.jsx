import React from 'react';
import { 
  Zap, 
  ShieldCheck, 
  QrCode, 
  SlidersHorizontal, 
  Database, 
  Terminal 
} from 'lucide-react';

export function Features({ onGetStarted }) {
  const features = [
    {
      icon: Zap,
      color: 'from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30',
      title: 'Ultra-Fast 302 Redirects',
      description: 'Indexed database lookups powered by PostgreSQL and Drizzle ORM ensure sub-millisecond redirection response times.',
    },
    {
      icon: SlidersHorizontal,
      color: 'from-indigo-500/20 to-cyan-500/20 text-indigo-400 border-indigo-500/30',
      title: 'Custom Branded Aliases',
      description: 'Choose your own custom back-half slugs like /my-portfolio or /summer-sale to increase click-through rates.',
    },
    {
      icon: QrCode,
      color: 'from-cyan-500/20 to-blue-500/20 text-cyan-400 border-cyan-500/30',
      title: 'Instant QR Code Generator',
      description: 'High-resolution vector SVG and PNG downloads with theme switches, perfect for physical flyers, menus, and presentations.',
    },
    {
      icon: ShieldCheck,
      color: 'from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30',
      title: 'JWT Secure Ownership',
      description: 'Secure authentication ensures only you can view, manage, and delete your links from your private dashboard.',
    },
    {
      icon: Database,
      color: 'from-purple-500/20 to-pink-500/20 text-purple-400 border-purple-500/30',
      title: 'PostgreSQL & Drizzle ORM',
      description: 'Built with relational data integrity, unique constraints, and automated timestamps for enterprise durability.',
    },
    {
      icon: Terminal,
      color: 'from-rose-500/20 to-amber-500/20 text-rose-400 border-rose-500/30',
      title: 'REST API Ready',
      description: 'Full RESTful endpoints for user signup, login, link shortening, codes querying, and deletion.',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Everything You Need to Manage Links
        </h2>
        <p className="text-slate-400 mt-3 text-base">
          Built as a modern, full-stack link management platform engineered for speed, reliability, and ease of use.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <div
              key={idx}
              className="glass-panel p-6 rounded-2xl border border-slate-800/80 glass-panel-hover"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feat.color} border flex items-center justify-center mb-5`}
              >
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{feat.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {feat.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Banner CTA */}
      <div className="mt-16 glass-panel rounded-3xl p-8 sm:p-12 text-center border border-indigo-500/30 relative overflow-hidden bg-gradient-to-r from-indigo-950/40 via-slate-900/60 to-purple-950/40">
        <div className="max-w-xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            Ready to shorten your first link?
          </h3>
          <p className="text-slate-300 text-sm mb-6">
            Join now, generate custom links, and take full control of your digital presence.
          </p>
          <button
            onClick={onGetStarted}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-semibold text-sm shadow-xl shadow-indigo-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Get Started Free
          </button>
        </div>
      </div>
    </section>
  );
}
