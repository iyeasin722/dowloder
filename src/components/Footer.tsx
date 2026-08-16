import React, { useState } from 'react';
import { PageType } from '../types';
import { CATEGORIES } from '../data/downloads';
import { Download, ShieldCheck, Zap, Check, Globe } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageType) => void;
  onSelectCategory: (slug: string) => void;
  onOpenAdSettings: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onSelectCategory, onOpenAdSettings }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 3000);
  };

  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-xs transition-colors mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Col 1 & 2: Brand & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="DownloadHub home"
              className="flex items-center gap-2 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
            >
              <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
                <Download className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-base text-slate-900 dark:text-white">
                Download<span className="text-blue-600 dark:text-blue-400">Hub</span>
              </span>
            </button>
            
            <p className="leading-relaxed text-slate-500 dark:text-slate-400 max-w-sm">
              Your safe, direct repository for verified software, Android APKs, utility tools, and games. Tested with VirusTotal multi-engine scans and backed by high-speed global mirrors.
            </p>

            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold text-[11px]">
                <ShieldCheck className="w-3.5 h-3.5" /> 100% Virus-Free
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 font-semibold text-[11px]">
                <Globe className="w-3.5 h-3.5" /> Netlify Edge CDN
              </span>
            </div>
          </div>

          {/* Col 3: Browse Categories */}
          <div className="space-y-3">
            <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">
              Categories
            </h4>
            <ul className="space-y-2">
              {CATEGORIES.filter(cat => cat.slug !== 'all').map(cat => (
                <li key={cat.id}>
                  <button
                    onClick={() => onSelectCategory(cat.slug)}
                    className="hover:text-blue-600 transition-colors text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Legal & Policy */}
          <div className="space-y-3">
            <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">
              Legal & Compliance
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate('privacy')} className="hover:text-blue-600 transition-colors">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('dmca')} className="hover:text-blue-600 transition-colors">
                  DMCA Copyright Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-blue-600 transition-colors">
                  Contact Support
                </button>
              </li>
              <li>
                <button onClick={onOpenAdSettings} className="text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 font-semibold">
                  <Zap className="w-3 h-3" /> Adsterra Monetization
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Updates Newsletter */}
          <div className="space-y-3">
            <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">
              Software Updates
            </h4>
            <p className="text-[11px] text-slate-500">
              Get notified of version releases, security patches, and new software additions.
            </p>
            
            {subscribed ? (
              <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 text-xs flex items-center gap-1.5 font-semibold">
                <Check className="w-4 h-4" /> Subscribed successfully!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email..."
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="w-full py-2 px-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-md transition-all active:scale-95"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom copyright & Netlify readiness */}
        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© 2026 DownloadHub Inc. All rights reserved. All trademarks and software belong to their respective developers.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              Built for <strong className="text-slate-700 dark:text-slate-300">Netlify Deployment</strong>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400">
              <Zap className="w-3 h-3" /> Adsterra Ready
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
