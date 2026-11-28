import React, { useState, useEffect } from 'react';
import { 
  Link2, 
  Trash2, 
  QrCode, 
  Copy, 
  Check, 
  ExternalLink, 
  Search, 
  RefreshCw, 
  Calendar, 
  ArrowUpRight, 
  BarChart2, 
  Hash, 
  AlertTriangle 
} from 'lucide-react';
import { api, getShortUrl } from '../config/api';

export function Dashboard({ onOpenQrCode, notify, onGoToShortener }) {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [deleteModalLink, setDeleteModalLink] = useState(null);

  const fetchLinks = async () => {
    try {
      setLoading(true);
      const res = await api.getCodes();
      if (res && Array.isArray(res.codes)) {
        setLinks(res.codes);
      }
    } catch (err) {
      notify(err.message || 'Failed to fetch links', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  const handleCopy = (link) => {
    const fullUrl = getShortUrl(link.shortCode);
    navigator.clipboard.writeText(fullUrl);
    setCopiedId(link.id);
    notify('Copied short URL to clipboard!', 'success');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const confirmDelete = async () => {
    if (!deleteModalLink) return;
    try {
      setDeletingId(deleteModalLink.id);
      await api.deleteUrl(deleteModalLink.id);
      setLinks((prev) => prev.filter((item) => item.id !== deleteModalLink.id));
      notify('Link deleted successfully', 'success');
      setDeleteModalLink(null);
    } catch (err) {
      notify(err.message || 'Failed to delete link', 'error');
    } finally {
      setDeletingId(null);
    }
  };

  // Filter links
  const filteredLinks = links.filter((item) => {
    const q = search.toLowerCase();
    return (
      item.shortCode?.toLowerCase().includes(q) ||
      item.targetURL?.toLowerCase().includes(q)
    );
  });

  const getDomain = (url) => {
    try {
      const parsed = new URL(url);
      return parsed.hostname.replace('www.', '');
    } catch {
      return url;
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Just now';
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Title & Stats */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <span>Link Dashboard</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-semibold font-mono">
              {links.length} {links.length === 1 ? 'Link' : 'Links'}
            </span>
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Manage your shortened URLs, monitor your aliases, and download QR codes.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchLinks}
            disabled={loading}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-medium border border-slate-700/80 transition-all"
            title="Refresh link list"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>

          <button
            onClick={onGoToShortener}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/20 transition-all"
          >
            <Link2 className="w-3.5 h-3.5" />
            <span>Create New Link</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Total Links</span>
            <BarChart2 className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-3xl font-extrabold text-white">{links.length}</div>
          <p className="text-xs text-slate-500 mt-1">Generated with your account</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Custom Slugs</span>
            <Hash className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-3xl font-extrabold text-white">
            {links.filter((l) => l.shortCode && l.shortCode.length > 7).length}
          </div>
          <p className="text-xs text-slate-500 mt-1">Branded custom link aliases</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Status</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
          </div>
          <div className="text-3xl font-extrabold text-emerald-400">Active</div>
          <p className="text-xs text-slate-500 mt-1">All destinations live and resolving</p>
        </div>
      </div>

      {/* Search Input */}
      <div className="mb-6 relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search by short code or destination URL..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm text-slate-200 placeholder-slate-500"
        />
      </div>

      {/* Loading state */}
      {loading && links.length === 0 && (
        <div className="py-20 text-center">
          <div className="w-8 h-8 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mx-auto mb-3" />
          <p className="text-sm text-slate-400">Loading your shortened links...</p>
        </div>
      )}

      {/* Empty State */}
      {!loading && links.length === 0 && (
        <div className="glass-panel rounded-3xl p-12 text-center border border-slate-800 max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto mb-4">
            <Link2 className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-white mb-1">No shortened links yet</h3>
          <p className="text-sm text-slate-400 mb-6">
            Get started by entering your first long URL in the shortener above!
          </p>
          <button
            onClick={onGoToShortener}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm shadow-lg shadow-indigo-600/30 transition-all inline-flex items-center gap-2"
          >
            <Link2 className="w-4 h-4" />
            <span>Shorten Your First Link</span>
          </button>
        </div>
      )}

      {/* No search results */}
      {!loading && links.length > 0 && filteredLinks.length === 0 && (
        <div className="glass-panel rounded-2xl p-8 text-center border border-slate-800">
          <p className="text-sm text-slate-400">
            No links found matching "<span className="text-white">{search}</span>"
          </p>
        </div>
      )}

      {/* Links List */}
      <div className="space-y-3">
        {filteredLinks.map((link) => {
          const shortUrl = getShortUrl(link.shortCode);
          const domain = getDomain(link.targetURL);
          const isCopied = copiedId === link.id;

          return (
            <div
              key={link.id}
              className="glass-panel p-4 sm:p-5 rounded-2xl border border-slate-800/80 glass-panel-hover flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              {/* Left Info */}
              <div className="min-w-0 flex-1 flex items-start gap-3.5">
                {/* Domain Favicon */}
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0 mt-0.5 overflow-hidden">
                  <img
                    src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`}
                    alt=""
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                    className="w-5 h-5 object-contain"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <a
                      href={shortUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-base font-bold text-indigo-300 hover:text-indigo-200 font-mono tracking-tight hover:underline flex items-center gap-1"
                    >
                      <span>/{link.shortCode}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopy(link)}
                      className="p-1 rounded-md text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
                      title="Copy full short URL"
                    >
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  {/* Target URL */}
                  <p
                    className="text-xs text-slate-400 truncate mt-1 hover:text-slate-200 transition-colors"
                    title={link.targetURL}
                  >
                    {link.targetURL}
                  </p>

                  {/* Date badge */}
                  <div className="flex items-center gap-3 mt-2 text-[11px] text-slate-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{formatDate(link.createdAt)}</span>
                    </span>
                    <span>•</span>
                    <span className="font-mono">{domain}</span>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-2 self-end sm:self-center shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800/80 w-full sm:w-auto justify-end">
                <button
                  type="button"
                  onClick={() => onOpenQrCode(link)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-medium border border-slate-800 transition-all hover:border-slate-700"
                >
                  <QrCode className="w-3.5 h-3.5 text-cyan-400" />
                  <span>QR Code</span>
                </button>

                <a
                  href={shortUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-all"
                  title="Visit Short URL"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => setDeleteModalLink(link)}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-all"
                  title="Delete link"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModalLink && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div 
            className="w-full max-w-md rounded-2xl glass-panel bg-slate-900/95 border border-slate-700/80 p-6 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-rose-400 mb-3">
              <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Delete Short Link</h3>
            </div>

            <p className="text-sm text-slate-300 mb-2">
              Are you sure you want to delete the short link{' '}
              <span className="font-mono font-bold text-indigo-300">
                /{deleteModalLink.shortCode}
              </span>
              ?
            </p>
            <p className="text-xs text-slate-400 mb-6">
              Anyone attempting to use this short URL will no longer be redirected to{' '}
              <span className="italic truncate block">{deleteModalLink.targetURL}</span>
            </p>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteModalLink(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deletingId !== null}
                onClick={confirmDelete}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold transition-all shadow-lg shadow-rose-600/30"
              >
                {deletingId ? 'Deleting...' : 'Delete Link'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
