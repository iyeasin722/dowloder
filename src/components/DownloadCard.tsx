import React from 'react';
import { DownloadItem } from '../types';
import { Download, Star, ShieldCheck, Bookmark, HardDrive } from 'lucide-react';

interface DownloadCardProps {
  item: DownloadItem;
  onSelect: (item: DownloadItem) => void;
  isBookmarked: boolean;
  onToggleBookmark: (item: DownloadItem) => void;
}

export const DownloadCard: React.FC<DownloadCardProps> = ({
  item,
  onSelect,
  isBookmarked,
  onToggleBookmark
}) => {
  const formatDownloads = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
    return num.toString();
  };

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-200">
      
      {/* Top badges: Editor Choice / Trending & Bookmark */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-1.5 flex-wrap">
          {item.isEditorChoice && (
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
              Choice
            </span>
          )}
          {item.isTrending && (
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
              Trending
            </span>
          )}
          <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
            {item.license}
          </span>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleBookmark(item);
          }}
          className={`p-1.5 rounded-lg transition-colors ${
            isBookmarked
              ? 'text-blue-600 bg-blue-50 dark:bg-blue-950/50'
              : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
          title={isBookmarked ? "Remove Bookmark" : "Save Download"}
        >
          <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-blue-600' : ''}`} />
        </button>
      </div>

      {/* Main App Info */}
      <div
        role="button"
        tabIndex={0}
        aria-label={`View details for ${item.title}`}
        onClick={() => onSelect(item)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(item);
          }
        }}
        className="flex items-start gap-3 mb-3 cursor-pointer rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        <img
          src={item.icon}
          alt={item.title}
          className="w-14 h-14 rounded-xl object-cover shadow-sm group-hover:scale-105 transition-transform duration-200 shrink-0"
          referrerPolicy="no-referrer"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
              {item.title}
            </h3>
            {item.virusTotalClean && (
              <ShieldCheck
                className="w-4 h-4 text-emerald-500 shrink-0"
                aria-label="VirusTotal verified clean"
              >
                <title>VirusTotal Verified Clean</title>
              </ShieldCheck>
            )}
          </div>
          
          <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5 leading-relaxed">
            {item.shortDesc}
          </p>
        </div>
      </div>

      {/* Metadata Pills: Rating, Size, Version */}
      <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 py-2 border-t border-slate-100 dark:border-slate-800/80 my-1">
        <div className="flex items-center gap-1 text-amber-500 font-semibold">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span>{item.rating}</span>
          <span className="text-slate-400 font-normal">({item.reviewsCount})</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1" title={`${item.downloadsCount.toLocaleString()} downloads`}>
            <Download className="w-3 h-3 text-slate-400" />
            {formatDownloads(item.downloadsCount)}
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <HardDrive className="w-3 h-3 text-slate-400" />
            {item.fileSize}
          </span>
          <span>•</span>
          <span className="font-mono text-[10px]">v{item.version}</span>
        </div>
      </div>

      {/* Platforms and Download Button */}
      <div className="flex items-center justify-between gap-2 mt-2 pt-1">
        <div className="flex items-center gap-1 overflow-hidden">
          {item.platform.slice(0, 3).map((plat) => (
            <span
              key={plat}
              className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 whitespace-nowrap"
            >
              {plat}
            </span>
          ))}
          {item.platform.length > 3 && (
            <span className="text-[9px] text-slate-400">+{item.platform.length - 3}</span>
          )}
        </div>

        <button
          onClick={() => onSelect(item)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 active:scale-95 shadow-sm transition-all whitespace-nowrap"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Get Free</span>
        </button>
      </div>
    </div>
  );
};
