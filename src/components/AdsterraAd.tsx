import React, { useEffect, useRef, useState } from 'react';
import { AdsterraConfig } from '../types';
import { ExternalLink, Sparkles, X, Zap } from 'lucide-react';

interface AdsterraAdProps {
  type: 'leaderboard' | 'medium-rectangle' | 'native-banner' | 'social-bar' | 'direct-link';
  config: AdsterraConfig;
  className?: string;
}

/**
 * Renders publisher-supplied ad markup.
 *
 * `dangerouslySetInnerHTML` does NOT execute <script> tags, which meant live
 * (non-demo) Adsterra units silently rendered nothing. We parse the snippet and
 * re-create each script node so the browser actually runs it.
 */
const LiveAdSlot: React.FC<{ code: string; className?: string }> = ({ code, className = '' }) => {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    host.innerHTML = '';

    const parsed = document.createRange().createContextualFragment('');
    const template = document.createElement('template');
    template.innerHTML = code;
    parsed.appendChild(template.content.cloneNode(true));

    // Non-script nodes can be appended as-is.
    host.appendChild(parsed);

    // Scripts cloned from a template are inert; rebuild them.
    host.querySelectorAll('script').forEach(oldScript => {
      const script = document.createElement('script');
      for (let i = 0; i < oldScript.attributes.length; i++) {
        const attr = oldScript.attributes.item(i);
        if (attr) script.setAttribute(attr.name, attr.value);
      }
      script.text = oldScript.textContent ?? '';
      oldScript.replaceWith(script);
    });

    return () => {
      host.innerHTML = '';
    };
  }, [code]);

  return (
    <div className={`adsterra-live-container overflow-hidden my-4 mx-auto text-center ${className}`}>
      <div className="text-[10px] uppercase font-mono tracking-widest text-slate-400 dark:text-slate-500 mb-1">
        Advertisement
      </div>
      <div ref={hostRef} className="flex justify-center" />
    </div>
  );
};

export const AdsterraAd: React.FC<AdsterraAdProps> = ({ type, config, className = '' }) => {
  const [isDismissed, setIsDismissed] = useState(false);

  if (!config.enabled || isDismissed) return null;

  // Render Live Adsterra Script / iframe if demoMode is false and code exists
  if (!config.demoMode) {
    let scriptCode = '';
    if (type === 'leaderboard') scriptCode = config.banner728x90Code;
    if (type === 'medium-rectangle') scriptCode = config.banner300x250Code;
    if (type === 'native-banner') scriptCode = config.nativeBannerCode;

    if (scriptCode && scriptCode.trim().length > 0) {
      return <LiveAdSlot code={scriptCode} className={className} />;
    }
  }

  // Demo / Simulated High CTR Adsterra Ad Units with rich aesthetics and clear "Ad by Adsterra" labeling
  if (type === 'leaderboard') {
    return (
      <aside
        aria-label="Sponsored Content"
        className={`w-full max-w-4xl mx-auto my-6 p-3 rounded-2xl bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-purple-500/10 border border-blue-500/20 dark:border-blue-500/30 relative overflow-hidden backdrop-blur-sm ${className}`}
      >
        <div className="flex items-center justify-between gap-4 flex-wrap sm:flex-nowrap">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-md shadow-blue-500/20 shrink-0">
              <Zap className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-700 dark:text-blue-300 border border-blue-500/30">
                  Adsterra 728×90 / 320×50
                </span>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  NordVPN: Encrypt Your Internet Connection
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
                Protect your privacy online with ultra-fast servers across 110+ countries. 73% Off + 3 Extra Months.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0 ml-auto">
            <a
              href={config.directLinkUrl || "https://adsterra.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 active:scale-95 rounded-xl shadow-md transition-all whitespace-nowrap"
            >
              <span>Get Protected</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </aside>
    );
  }

  if (type === 'medium-rectangle') {
    return (
      <aside
        aria-label="Sponsored Rectangle"
        className={`w-full max-w-[320px] mx-auto my-4 p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm relative ${className}`}
      >
        <div className="flex items-center justify-between text-[10px] text-slate-500 mb-2 font-mono uppercase">
          <span>Adsterra 300×250 Slot</span>
          <span className="flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-500" /> Sponsored
          </span>
        </div>

        <div className="aspect-[4/3] rounded-xl overflow-hidden mb-3 relative group">
          <img
            src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&auto=format&fit=crop&q=80"
            alt="Sponsored Game"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-3">
            <span className="text-white text-xs font-bold leading-tight">
              Play Free Cyberpunk MMORPG 2026
            </span>
            <span className="text-[11px] text-slate-300">No download needed • Instant Browser Play</span>
          </div>
        </div>

        <a
          href={config.directLinkUrl || "https://adsterra.com"}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md transition-all active:scale-95 text-center"
        >
          <span>Play Now Free</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </aside>
    );
  }

  if (type === 'native-banner') {
    return (
      <aside
        aria-label="Sponsored Articles Grid"
        className={`w-full my-8 p-5 rounded-2xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 ${className}`}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Sponsored Recommendations (Adsterra Native 4×1 Grid)
            </h4>
          </div>
          <span className="text-[10px] text-slate-500 font-mono">Adsterra Native</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: 'Fast Cloud VPS Hosting from $2.99/mo',
              desc: 'High-speed NVMe SSD with 99.99% uptime guarantee.',
              img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300&auto=format&fit=crop&q=80',
              cta: 'Deploy Server',
              tag: 'Cloud Hosting'
            },
            {
              title: 'Top 10 AI Tools for Developers in 2026',
              desc: 'Boost your coding output by 4x with these smart extensions.',
              img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=300&auto=format&fit=crop&q=80',
              cta: 'Read Guide',
              tag: 'Productivity'
            },
            {
              title: 'Play Strategy Empire Online Free',
              desc: 'Build your kingdom, gather alliances, conquer rival tribes.',
              img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=300&auto=format&fit=crop&q=80',
              cta: 'Play Game',
              tag: 'Web Game'
            },
            {
              title: '100% Free Antivirus & AdBlock Suite',
              desc: 'Safeguard your downloads from phishing & malware.',
              img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=300&auto=format&fit=crop&q=80',
              cta: 'Download Tool',
              tag: 'Security'
            }
          ].map((item, idx) => (
            <a
              key={idx}
              href={config.directLinkUrl || "https://adsterra.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-xl overflow-hidden bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800/80 hover:border-blue-500/50 hover:shadow-lg transition-all duration-200"
            >
              <div className="h-32 w-full overflow-hidden relative">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-2 left-2 px-2 py-0.5 text-[10px] font-semibold rounded bg-black/70 text-white backdrop-blur-xs">
                  {item.tag}
                </span>
              </div>
              <div className="p-3 flex-1 flex flex-col justify-between">
                <div>
                  <h5 className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-500 transition-colors line-clamp-2 leading-snug">
                    {item.title}
                  </h5>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                  <span>{item.cta}</span>
                  <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </aside>
    );
  }

  if (type === 'social-bar') {
    return (
      <div className="fixed bottom-3 right-3 left-3 sm:left-auto sm:max-w-md z-40 animate-bounce-subtle">
        <aside
          aria-label="Adsterra Social Bar"
          className="p-3 rounded-2xl bg-slate-900/95 text-white border border-blue-500/40 shadow-2xl backdrop-blur-md flex items-center gap-3 relative"
        >
          <button
            onClick={() => setIsDismissed(true)}
            className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-slate-800 border border-slate-700 text-slate-400 hover:text-white flex items-center justify-center text-xs shadow-md"
            title="Close Ad"
          >
            <X className="w-3.5 h-3.5" />
          </button>

          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-red-500 flex items-center justify-center shrink-0">
            <Zap className="w-5 h-5 text-white" />
          </div>

          <div className="flex-1 min-w-0 pr-2">
            <div className="flex items-center gap-1.5">
              <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                Adsterra Social Bar
              </span>
              <span className="text-[11px] font-bold text-white truncate">Special Download Offer</span>
            </div>
            <p className="text-[11px] text-slate-300 line-clamp-1 mt-0.5">
              Speed up your downloads by 500% with premium multi-threaded cloud mirrors.
            </p>
          </div>

          <a
            href={config.directLinkUrl || "https://adsterra.com"}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-md whitespace-nowrap active:scale-95 transition-transform"
          >
            Try Free
          </a>
        </aside>
      </div>
    );
  }

  if (type === 'direct-link') {
    return (
      <a
        href={config.directLinkUrl || "https://adsterra.com"}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-sm shadow-lg shadow-orange-500/20 transition-all active:scale-95 ${className}`}
      >
        <Zap className="w-4 h-4 text-amber-200 animate-pulse" />
        <span>Sponsored Fast Mirror (Ultra Speed)</span>
        <ExternalLink className="w-3.5 h-3.5" />
      </a>
    );
  }

  return null;
};
