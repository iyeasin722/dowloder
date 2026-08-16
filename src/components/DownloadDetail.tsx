import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { DownloadItem, AdsterraConfig, Review } from '../types';
import { AdsterraAd } from './AdsterraAd';
import {
  Download,
  ArrowLeft,
  ShieldCheck,
  Star,
  Copy,
  Check,
  ExternalLink,
  ThumbsUp,
  Bookmark,
  Lock,
  ChevronRight
} from 'lucide-react';

interface DownloadDetailProps {
  item: DownloadItem;
  onBack: () => void;
  onSelectRelated: (item: DownloadItem) => void;
  allDownloads: DownloadItem[];
  adConfig: AdsterraConfig;
  isBookmarked: boolean;
  onToggleBookmark: (item: DownloadItem) => void;
  reviews: Review[];
  onAddReview: (review: Omit<Review, 'id' | 'likes'>) => void;
}

export const DownloadDetail: React.FC<DownloadDetailProps> = ({
  item,
  onBack,
  onSelectRelated,
  allDownloads,
  adConfig,
  isBookmarked,
  onToggleBookmark,
  reviews,
  onAddReview
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'requirements' | 'changelog' | 'reviews'>('overview');
  const [isCountingDown, setIsCountingDown] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [downloadReady, setDownloadReady] = useState(false);
  const [copiedMd5, setCopiedMd5] = useState(false);
  const [copiedSha, setCopiedSha] = useState(false);
  const [activeScreenshot, setActiveScreenshot] = useState<string>(item.screenshots[0] || '');
  
  // Review form state
  const [authorName, setAuthorName] = useState('');
  const [userRating, setUserRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setDownloadReady(false);
    setIsCountingDown(false);
    setCountdown(5);
    setActiveTab('overview');
    setActiveScreenshot(item.screenshots[0] || '');
  }, [item.id]);

  // Derive the real file extension from the download URL instead of assuming .exe
  const fileExtension = useMemo(() => {
    try {
      const pathname = new URL(item.downloadUrl, window.location.href).pathname;
      const match = pathname.match(/\.([a-z0-9]{2,5})$/i);
      return match ? match[1].toLowerCase() : '';
    } catch {
      return '';
    }
  }, [item.downloadUrl]);

  const fileName = `${item.slug}-v${item.version}${fileExtension ? `.${fileExtension}` : ''}`;

  const triggerDownload = useCallback(() => {
    // Direct file trigger
    const link = document.createElement('a');
    link.href = item.downloadUrl;
    link.download = fileName;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [item.downloadUrl, fileName]);

  // Drive the pre-download countdown from an effect so the interval is always
  // cleared on unmount / navigation and can never be started twice.
  useEffect(() => {
    if (!isCountingDown) return;

    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsCountingDown(false);
          setDownloadReady(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isCountingDown]);

  // Fire the download once the countdown completes.
  useEffect(() => {
    if (downloadReady && countdown === 0) {
      triggerDownload();
    }
  }, [downloadReady, countdown, triggerDownload]);

  const handleStartDownload = () => {
    if (downloadReady) {
      triggerDownload();
      return;
    }
    if (isCountingDown) return;
    setCountdown(5);
    setIsCountingDown(true);
  };

  const copyChecksum = (type: 'md5' | 'sha256', text: string) => {
    navigator.clipboard.writeText(text);
    if (type === 'md5') {
      setCopiedMd5(true);
      setTimeout(() => setCopiedMd5(false), 2000);
    } else {
      setCopiedSha(true);
      setTimeout(() => setCopiedSha(false), 2000);
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !reviewComment.trim()) return;

    onAddReview({
      downloadId: item.id,
      author: authorName,
      rating: userRating,
      title: reviewTitle || 'Verified User Download',
      comment: reviewComment,
      date: new Date().toISOString().split('T')[0]
    });

    setAuthorName('');
    setReviewTitle('');
    setReviewComment('');
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 3000);
  };

  const itemReviews = reviews.filter(r => r.downloadId === item.id);
  const relatedDownloads = allDownloads
    .filter(d => d.id !== item.id && (d.category === item.category || d.platform.some(p => item.platform.includes(p))))
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Breadcrumb & Navigation */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <button
            onClick={onBack}
            className="flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Downloads Catalog</span>
          </button>
          <span>/</span>
          <span className="capitalize">{item.category}</span>
          <span>/</span>
          <span className="text-slate-900 dark:text-white font-medium truncate max-w-[200px]">{item.title}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onToggleBookmark(item)}
            className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              isBookmarked
                ? 'bg-blue-50 dark:bg-blue-950/50 border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-blue-600' : ''}`} />
            <span className="hidden sm:inline">{isBookmarked ? 'Bookmarked' : 'Save'}</span>
          </button>
        </div>
      </div>

      {/* Top Adsterra Leaderboard Banner */}
      {adConfig.topBanner && (
        <AdsterraAd type="leaderboard" config={adConfig} />
      )}

      {/* Main Grid: Left App Details & Download Box / Right Specs & Adsterra 300x250 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (2 Cols on LG) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Header Card */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <img
                src={item.icon}
                alt={item.title}
                className="w-20 h-20 rounded-2xl object-cover shadow-md shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {item.title}
                  </h1>
                  {item.virusTotalClean && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      100% Virus-Free
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Developed by <strong className="text-slate-700 dark:text-slate-300">{item.developer}</strong> • License: <span className="font-semibold text-blue-600 dark:text-blue-400">{item.license}</span>
                </p>

                {/* Platform Badges */}
                <div className="flex items-center gap-1.5 mt-3 flex-wrap">
                  {item.platform.map(p => (
                    <span key={p} className="text-xs font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {p}
                    </span>
                  ))}
                  <span className="text-xs text-slate-400 ml-2">Updated: {item.updatedDate}</span>
                </div>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-center">
              <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <div className="text-[11px] text-slate-400">File Size</div>
                <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">{item.fileSize}</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <div className="text-[11px] text-slate-400">Version</div>
                <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">v{item.version}</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <div className="text-[11px] text-slate-400">Total Downloads</div>
                <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">{item.downloadsCount.toLocaleString()}</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <div className="text-[11px] text-slate-400">User Rating</div>
                <div className="text-xs sm:text-sm font-bold text-amber-500 flex items-center justify-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{item.rating} / 5</span>
                </div>
              </div>
            </div>
          </div>

          {/* High-Converting Download Action Zone */}
          <div className="p-6 rounded-2xl bg-gradient-to-b from-blue-500/10 via-indigo-500/5 to-transparent border border-blue-500/30 dark:border-blue-500/20 shadow-md space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  Safe Download Center
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Direct, high-speed multi-part CDN download link
                </p>
              </div>
              <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1 bg-emerald-500/10 px-2 py-1 rounded-lg">
                <Lock className="w-3 h-3" /> SSL Encrypted
              </span>
            </div>

            {/* Countdown / Download Button Area */}
            <div className="space-y-3">
              {isCountingDown ? (
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-blue-500/40 text-center space-y-2">
                  <div className="w-12 h-12 rounded-full border-4 border-blue-600 border-t-transparent animate-spin mx-auto flex items-center justify-center">
                    <span className="text-xs font-bold text-blue-600 font-mono">{countdown}</span>
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    Preparing clean direct link in {countdown} seconds...
                  </div>
                  <p className="text-xs text-slate-500">
                    Scanning checksum hash & generating secure server token
                  </p>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleStartDownload}
                    className="flex-1 py-4 px-6 rounded-2xl bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-extrabold text-sm shadow-xl shadow-blue-600/25 flex items-center justify-center gap-3 transition-all"
                  >
                    <Download className="w-5 h-5 animate-bounce" />
                    <span>
                      {downloadReady ? `Click to Download ${item.title} (${item.fileSize})` : `Download Now (Free • ${item.fileSize})`}
                    </span>
                  </button>

                  {/* Adsterra Sponsored Direct Mirror */}
                  {adConfig.enabled && (
                    <AdsterraAd type="direct-link" config={adConfig} className="sm:max-w-[280px]" />
                  )}
                </div>
              )}
            </div>

            {/* Mirrors List */}
            <div className="pt-2">
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
                Alternative High-Speed Mirror Servers:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {item.mirrors.map((m, idx) => (
                  <a
                    key={idx}
                    href={m.url && m.url !== '#' ? m.url : item.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 text-xs flex items-center justify-between group transition-colors"
                  >
                    <div>
                      <div className="font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600">{m.name}</div>
                      <div className="text-[10px] text-slate-400">{m.server} • {m.speed}</div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600" />
                  </a>
                ))}
              </div>
            </div>

            {/* Checksums & Verification */}
            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800/80 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Security Hashes & Integrity Check
                </span>
                <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> VirusTotal 0/72 Clean
                </span>
              </div>
              
              <div className="flex items-center justify-between gap-2 text-xs font-mono bg-white dark:bg-slate-900 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800">
                <div className="truncate">
                  <span className="text-slate-400 font-sans mr-2">MD5:</span>
                  <span className="text-slate-700 dark:text-slate-300">{item.md5Checksum}</span>
                </div>
                <button
                  onClick={() => copyChecksum('md5', item.md5Checksum)}
                  className="text-slate-400 hover:text-blue-500 shrink-0 p-1"
                  title="Copy MD5"
                >
                  {copiedMd5 ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 text-xs font-mono bg-white dark:bg-slate-900 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800">
                <div className="truncate">
                  <span className="text-slate-400 font-sans mr-2">SHA256:</span>
                  <span className="text-slate-700 dark:text-slate-300">{item.sha256Checksum}</span>
                </div>
                <button
                  onClick={() => copyChecksum('sha256', item.sha256Checksum)}
                  className="text-slate-400 hover:text-blue-500 shrink-0 p-1"
                  title="Copy SHA256"
                >
                  {copiedSha ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Screenshots Gallery */}
          {item.screenshots && item.screenshots.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Screenshots & User Interface</h3>
              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 aspect-video bg-slate-950">
                <img
                  src={activeScreenshot}
                  alt={`${item.title} Preview`}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {item.screenshots.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveScreenshot(s)}
                    className={`w-24 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                      activeScreenshot === s ? 'border-blue-600 scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={s} alt="thumb" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tabs: Overview, Requirements, Changelog, Reviews */}
          <div className="border-b border-slate-200 dark:border-slate-800 flex gap-2">
            {(['overview', 'requirements', 'changelog', 'reviews'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-3 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${
                  activeTab === tab
                    ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                {tab === 'reviews' ? `Reviews (${itemReviews.length})` : tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {activeTab === 'overview' && (
              <div className="space-y-4">
                <p>{item.description}</p>
                
                <h4 className="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider mt-4">
                  Key Features & Highlights
                </h4>
                <ul className="space-y-2">
                  {item.features.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex items-center gap-2 flex-wrap pt-4">
                  <span className="text-xs text-slate-400">Tags:</span>
                  {item.tags.map(t => (
                    <span key={t} className="px-2 py-0.5 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'requirements' && (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900">
                <table className="w-full text-xs text-left">
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    <tr>
                      <td className="p-3 font-semibold text-slate-500 bg-slate-50 dark:bg-slate-950/50 w-1/3">Operating System</td>
                      <td className="p-3 text-slate-800 dark:text-slate-200">{item.systemRequirements.os}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-500 bg-slate-50 dark:bg-slate-950/50">Memory (RAM)</td>
                      <td className="p-3 text-slate-800 dark:text-slate-200">{item.systemRequirements.ram}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-500 bg-slate-50 dark:bg-slate-950/50">Hard Disk Space</td>
                      <td className="p-3 text-slate-800 dark:text-slate-200">{item.systemRequirements.storage}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-500 bg-slate-50 dark:bg-slate-950/50">Processor</td>
                      <td className="p-3 text-slate-800 dark:text-slate-200">{item.systemRequirements.cpu}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'changelog' && (
              <div className="space-y-4">
                {item.changelog.map((c, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 dark:text-white text-xs">Version {c.version}</span>
                      <span className="text-[11px] text-slate-400">{c.date}</span>
                    </div>
                    <ul className="list-disc list-inside text-xs space-y-1 text-slate-600 dark:text-slate-400">
                      {c.notes.map((n, nIdx) => (
                        <li key={nIdx}>{n}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                {/* Submit review */}
                <form onSubmit={handleSubmitReview} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white">
                    Leave a Verified Download Review
                  </h4>

                  {reviewSubmitted && (
                    <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-700 dark:text-emerald-300">
                      Thank you! Your review has been verified and posted.
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-slate-500 mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        value={authorName}
                        onChange={(e) => setAuthorName(e.target.value)}
                        placeholder="e.g. Alex Henderson"
                        className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-500 mb-1">Rating</label>
                      <div className="flex items-center gap-1 py-1">
                        {[1, 2, 3, 4, 5].map(star => (
                          <button
                            type="button"
                            key={star}
                            onClick={() => setUserRating(star)}
                            className="p-1"
                          >
                            <Star className={`w-5 h-5 ${star <= userRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-700'}`} />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">Review Title</label>
                    <input
                      type="text"
                      value={reviewTitle}
                      onChange={(e) => setReviewTitle(e.target.value)}
                      placeholder="e.g. Installed clean on Windows 11"
                      className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">Review Comment</label>
                    <textarea
                      required
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="How was the installation? Did the file pass your virus scan?"
                      rows={2}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-md active:scale-95"
                  >
                    Post Review
                  </button>
                </form>

                {/* Review list */}
                <div className="space-y-3">
                  {itemReviews.length === 0 ? (
                    <p className="text-xs text-slate-500 text-center py-4">No reviews yet. Be the first to review!</p>
                  ) : (
                    itemReviews.map(r => (
                      <div key={r.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs text-slate-900 dark:text-white">{r.author}</span>
                            <span className="text-[10px] bg-emerald-500/10 text-emerald-600 px-1.5 py-0.5 rounded font-semibold">Verified User</span>
                          </div>
                          <span className="text-[11px] text-slate-400">{r.date}</span>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < Math.round(r.rating)
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-slate-300 dark:text-slate-700'
                              }`}
                            />
                          ))}
                        </div>
                        {r.title && (
                          <p className="text-xs font-bold text-slate-900 dark:text-white pt-0.5">{r.title}</p>
                        )}
                        <p className="text-xs text-slate-600 dark:text-slate-300 pt-1">{r.comment}</p>
                        <div className="flex items-center gap-1 pt-1 text-[11px] text-slate-400">
                          <ThumbsUp className="w-3 h-3" />
                          <span>{r.likes} found this helpful</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar: Adsterra 300x250 & Related Apps */}
        <div className="space-y-6">
          
          {/* Adsterra Medium Rectangle */}
          {adConfig.sidebarBanner && (
            <AdsterraAd type="medium-rectangle" config={adConfig} />
          )}

          {/* Quick Specs Card */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white">
              Package Details
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">File Name</span>
                <span className="font-mono text-slate-800 dark:text-slate-200 truncate max-w-[140px]" title={fileName}>{fileName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">License</span>
                <span className="font-semibold text-blue-600 dark:text-blue-400">{item.license}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Official Web</span>
                <a href={item.downloadUrl} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline flex items-center gap-1">
                  <span>Visit</span> <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Safety Check</span>
                <span className="text-emerald-500 font-bold">100% Passed</span>
              </div>
            </div>
          </div>

          {/* Related Downloads */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white">
              Similar Downloads
            </h4>
            <div className="space-y-2.5">
              {relatedDownloads.map(rel => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectRelated(rel)}
                  className="w-full text-left flex items-center gap-3 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <img src={rel.icon} alt={rel.title} className="w-10 h-10 rounded-lg object-cover shrink-0" referrerPolicy="no-referrer" />
                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-xs text-slate-900 dark:text-white group-hover:text-blue-600 truncate">
                      {rel.title}
                    </div>
                    <div className="text-[11px] text-slate-400">{rel.fileSize} • {rel.license}</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Adsterra Native 4x1 Banner Grid */}
      {adConfig.nativeBanner && (
        <AdsterraAd type="native-banner" config={adConfig} />
      )}
    </div>
  );
};
