import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Link2, 
  ArrowRight, 
  Sparkles, 
  Copy, 
  Check, 
  QrCode, 
  ExternalLink, 
  SlidersHorizontal, 
  Clipboard, 
  CornerDownLeft,
  ShieldCheck,
  Zap,
  Globe
} from 'lucide-react';
import { api, getShortUrl } from '../config/api';
import { useAuth } from '../context/AuthContext';

export function HeroShortener({ onOpenAuth, onOpenQrCode, onLinkCreated, notify }) {
  const { isAuthenticated } = useAuth();
  const [url, setUrl] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [showCustomCode, setShowCustomCode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [lastCreated, setLastCreated] = useState(null);
  const [copied, setCopied] = useState(false);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setUrl(text);
        setError('');
      }
    } catch {
      notify('Unable to access clipboard. Please paste manually.', 'error');
    }
  };

  const fireConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#6366f1', '#a855f7', '#38bdf8', '#34d399']
    });
  };

  const handleShorten = async (e) => {
    e?.preventDefault();
    setError('');

    if (!isAuthenticated) {
      onOpenAuth();
      return;
    }

    if (!url.trim()) {
      setError('Please enter a destination URL to shorten.');
      return;
    }

    // Add protocol if user typed just domain
    let processedUrl = url.trim();
    if (!/^https?:\/\//i.test(processedUrl)) {
      processedUrl = 'https://' + processedUrl;
    }

    try {
      setLoading(true);
      const res = await api.shortenUrl({
        url: processedUrl,
        code: customCode.trim() || undefined,
      });

      setLastCreated(res);
      setUrl('');
      setCustomCode('');
      setShowCustomCode(false);
      fireConfetti();
      notify('Short link created successfully!', 'success');
      onLinkCreated?.(res);
    } catch (err) {
      setError(err.message || 'Failed to shorten URL. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (shortCode) => {
    const fullUrl = getShortUrl(shortCode);
    navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    notify('Copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative pt-12 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
      {/* Decorative background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Pill Badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-6 shadow-sm hover:border-indigo-500/50 transition-colors">
        <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
        <span>Instant Redirection • Custom Aliases • Free QR Codes</span>
      </div>

      {/* Main Heading */}
      <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight sm:leading-none">
        Shorten Links.{' '}
        <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent">
          Expand Your Reach.
        </span>
      </h1>

      <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-400 mb-10 leading-relaxed">
        Transform lengthy, messy links into sleek, high-converting short URLs with custom slugs and instant QR code downloads.
      </p>

      {/* Shortener Box */}
      <div className="max-w-3xl mx-auto glass-panel p-3 sm:p-4 rounded-3xl border border-slate-700/80 shadow-2xl relative">
        <form onSubmit={handleShorten} className="space-y-3">
          <div className="flex flex-col sm:flex-row items-center gap-2">
            <div className="relative w-full flex-1">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <Link2 className="w-5 h-5 text-indigo-400" />
              </div>
              <input
                type="text"
                value={url}
                onChange={(e) => { setUrl(e.target.value); setError(''); }}
                placeholder="Paste long link here (e.g. https://my-portfolio.com/projects/...)"
                className="w-full pl-12 pr-24 py-4 rounded-2xl glass-input text-sm sm:text-base text-white placeholder-slate-500 font-medium"
              />
              <button
                type="button"
                onClick={handlePaste}
                className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-xs font-medium border border-slate-700/60 transition-colors"
              >
                <Clipboard className="w-3.5 h-3.5" />
                <span>Paste</span>
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-bold text-sm sm:text-base shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 shrink-0 disabled:opacity-60 disabled:pointer-events-none"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>{isAuthenticated ? 'Shorten URL' : 'Sign In to Shorten'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

          {/* Custom Slug Expansion Bar */}
          {isAuthenticated && (
            <div className="text-left">
              <div className="flex items-center justify-between pt-1 px-1">
                <button
                  type="button"
                  onClick={() => setShowCustomCode(!showCustomCode)}
                  className="flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-indigo-300 transition-colors"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{showCustomCode ? 'Hide custom alias' : 'Add custom alias (optional)'}</span>
                </button>
                <span className="text-[11px] text-slate-500">Press Enter ↵ to shorten</span>
              </div>

              {showCustomCode && (
                <div className="mt-2.5 p-3 rounded-2xl bg-slate-900/90 border border-slate-800 animate-in fade-in duration-200">
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Custom Back-half
                  </label>
                  <div className="flex items-center rounded-xl bg-slate-950/80 border border-slate-700/60 overflow-hidden">
                    <span className="px-3 text-xs text-slate-500 border-r border-slate-800 font-mono bg-slate-900/50 py-2.5">
                      snip.url/
                    </span>
                    <input
                      type="text"
                      placeholder="my-portfolio-2026"
                      value={customCode}
                      onChange={(e) => setCustomCode(e.target.value)}
                      className="flex-1 bg-transparent px-3 py-2 text-sm text-slate-200 placeholder-slate-600 focus:outline-none font-mono"
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {!isAuthenticated && (
            <div className="text-left p-3 rounded-2xl bg-indigo-950/20 border border-indigo-900/40 text-xs text-indigo-300 flex items-center justify-between">
              <span>Authentication is required to create short links and track them in your dashboard.</span>
              <button
                type="button"
                onClick={onOpenAuth}
                className="underline font-semibold hover:text-white shrink-0 ml-2"
              >
                Sign In Now
              </button>
            </div>
          )}

          {error && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs text-left">
              {error}
            </div>
          )}
        </form>

        {/* Success Card Result */}
        {lastCreated && (
          <div className="mt-4 p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 text-left animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" /> Your Short Link is Ready
              </span>
              <span className="text-[11px] text-slate-400 font-mono">
                Code: {lastCreated.shortCode}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/90 p-3 rounded-xl border border-slate-800">
              <div className="min-w-0 flex-1">
                <a
                  href={getShortUrl(lastCreated.shortCode)}
                  target="_blank"
                  rel="noreferrer"
                  className="text-base sm:text-lg font-bold text-indigo-300 hover:text-indigo-200 font-mono truncate block hover:underline"
                >
                  {getShortUrl(lastCreated.shortCode)}
                </a>
                <p className="text-xs text-slate-500 truncate mt-0.5">
                  Redirects to: {lastCreated.targetURL}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopy(lastCreated.shortCode)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md transition-all"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenQrCode(lastCreated)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium border border-slate-700 transition-all"
                >
                  <QrCode className="w-3.5 h-3.5 text-cyan-400" />
                  <span>QR Code</span>
                </button>

                <a
                  href={getShortUrl(lastCreated.shortCode)}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-all"
                  title="Visit Link"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick stats trust badge */}
      <div className="grid grid-cols-3 max-w-lg mx-auto gap-4 mt-12 text-slate-400 text-center text-xs">
        <div className="flex flex-col items-center">
          <Zap className="w-4 h-4 text-amber-400 mb-1" />
          <span className="font-bold text-slate-200">Instant</span>
          <span className="text-[11px] text-slate-500">Fast 302 Redirections</span>
        </div>
        <div className="flex flex-col items-center">
          <ShieldCheck className="w-4 h-4 text-emerald-400 mb-1" />
          <span className="font-bold text-slate-200">Secure</span>
          <span className="text-[11px] text-slate-500">JWT & Drizzle ORM</span>
        </div>
        <div className="flex flex-col items-center">
          <Globe className="w-4 h-4 text-cyan-400 mb-1" />
          <span className="font-bold text-slate-200">Global</span>
          <span className="text-[11px] text-slate-500">Any Target URL</span>
        </div>
      </div>
    </div>
  );
}
