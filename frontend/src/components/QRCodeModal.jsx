import React, { useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { X, Download, Copy, Check, ExternalLink, QrCode } from 'lucide-react';
import { getShortUrl } from '../config/api';

export function QRCodeModal({ isOpen, onClose, link, onCopySuccess }) {
  const [copied, setCopied] = useState(false);
  const [invertColors, setInvertColors] = useState(false);
  const qrRef = useRef(null);

  if (!isOpen || !link) return null;

  const shortUrl = getShortUrl(link.shortCode);

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    onCopySuccess?.('Copied short URL to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPNG = () => {
    const svg = qrRef.current?.querySelector('svg');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = 1000;
      canvas.height = 1000;
      // Draw background
      ctx.fillStyle = invertColors ? '#0f172a' : '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      // Draw QR code with padding
      ctx.drawImage(img, 100, 100, 800, 800);
      
      const pngFile = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.download = `snipurl-qr-${link.shortCode}.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };

    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="w-full max-w-sm rounded-2xl glass-panel bg-slate-900/95 border border-slate-700/80 p-6 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-5">
          <div className="inline-flex p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mb-2">
            <QrCode className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white">QR Code</h3>
          <p className="text-xs text-slate-400 font-mono mt-0.5 truncate max-w-[260px] mx-auto">
            {shortUrl}
          </p>
        </div>

        {/* QR Code Container */}
        <div 
          ref={qrRef}
          className={`p-6 rounded-2xl flex items-center justify-center transition-colors shadow-inner mx-auto max-w-[240px] border ${
            invertColors 
              ? 'bg-slate-950 border-slate-800' 
              : 'bg-white border-slate-200'
          }`}
        >
          <QRCodeSVG
            value={shortUrl}
            size={180}
            level="H"
            includeMargin={false}
            fgColor={invertColors ? '#818cf8' : '#0f172a'}
            bgColor={invertColors ? '#090a0f' : '#ffffff'}
          />
        </div>

        {/* Style switch */}
        <div className="flex items-center justify-center gap-2 mt-4 text-xs text-slate-400">
          <span>Theme:</span>
          <button
            onClick={() => setInvertColors(false)}
            className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-all ${
              !invertColors 
                ? 'bg-slate-800 text-white border-slate-600' 
                : 'text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
          >
            Clean Light
          </button>
          <button
            onClick={() => setInvertColors(true)}
            className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-all ${
              invertColors 
                ? 'bg-indigo-600/30 text-indigo-300 border-indigo-500/50' 
                : 'text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
          >
            Neon Dark
          </button>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 mt-6">
          <button
            onClick={handleCopy}
            className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-all"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy URL'}</span>
          </button>

          <button
            onClick={handleDownloadPNG}
            className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/20 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PNG</span>
          </button>
        </div>
      </div>
    </div>
  );
}
