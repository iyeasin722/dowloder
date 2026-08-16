import React, { useEffect, useState } from 'react';
import { AdsterraConfig } from '../types';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { X, Check, Copy, Sliders, ShieldCheck, HelpCircle } from 'lucide-react';

interface AdsterraSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: AdsterraConfig;
  onSaveConfig: (newConfig: AdsterraConfig) => void;
}

export const AdsterraSettingsModal: React.FC<AdsterraSettingsModalProps> = ({
  isOpen,
  onClose,
  config,
  onSaveConfig
}) => {
  const [formData, setFormData] = useState<AdsterraConfig>(config);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'settings' | 'instructions'>('settings');

  useModalBehavior(isOpen, onClose);

  // Re-sync the form whenever the modal is reopened, so a cancelled edit
  // doesn't linger as stale state the next time it's opened.
  useEffect(() => {
    if (isOpen) setFormData(config);
  }, [isOpen, config]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveConfig(formData);
    onClose();
  };

  const copyNetlifySnippet = () => {
    navigator.clipboard.writeText(`<!-- Paste in public/index.html or via Adsterra Manager in DownloadHub -->
<script type="text/javascript">
  atOptions = {
    'key' : '${formData.publisherId || "YOUR_ADSTERRA_KEY"}',
    'format' : 'iframe',
    'height' : 90,
    'width' : 728,
    'params' : {}
  };
</script>
<script type="text/javascript" src="//www.topcreativeformat.com/${formData.publisherId || "YOUR_KEY"}/invoke.js"></script>`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Adsterra ad placement settings"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden max-h-[90vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400 border border-blue-600/20">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                Adsterra Ad Placements & Monetization
              </h3>
              <p className="text-xs text-slate-500">
                Configure your Adsterra network units, demo mode, and direct link triggers
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 px-6 bg-slate-50/30 dark:bg-slate-900/30">
          <button
            onClick={() => setActiveTab('settings')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-colors ${
              activeTab === 'settings'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            Ad Units & Scripts
          </button>
          <button
            onClick={() => setActiveTab('instructions')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'instructions'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Netlify & Adsterra Setup Guide</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-sm text-slate-700 dark:text-slate-300">
          {activeTab === 'settings' ? (
            <form onSubmit={handleSave} className="space-y-5">
              {/* Master Switches */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-slate-900 dark:text-white">Enable Advertisements</span>
                    <p className="text-xs text-slate-500">Show or hide all ad spaces across DownloadHub</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.enabled}
                      onChange={(e) => setFormData({ ...formData, enabled: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-700">
                  <div>
                    <span className="font-semibold text-slate-900 dark:text-white">Demo / Preview Mode</span>
                    <p className="text-xs text-slate-500">
                      Shows designed Adsterra placeholder ads for testing without needing active publisher approval
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.demoMode}
                      onChange={(e) => setFormData({ ...formData, demoMode: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                  </label>
                </div>
              </div>

              {/* Placement Units */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Active Placement Slots</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 cursor-pointer hover:border-blue-500 transition-colors">
                    <input
                      type="checkbox"
                      checked={formData.topBanner}
                      onChange={(e) => setFormData({ ...formData, topBanner: e.target.checked })}
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <div>
                      <div className="font-medium text-xs text-slate-900 dark:text-white">728×90 / 320×50 Header Leaderboard</div>
                      <div className="text-[11px] text-slate-500">Top of catalog & download page</div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 cursor-pointer hover:border-blue-500 transition-colors">
                    <input
                      type="checkbox"
                      checked={formData.sidebarBanner}
                      onChange={(e) => setFormData({ ...formData, sidebarBanner: e.target.checked })}
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <div>
                      <div className="font-medium text-xs text-slate-900 dark:text-white">300×250 Medium Rectangle</div>
                      <div className="text-[11px] text-slate-500">Sidebar & file specifications</div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 cursor-pointer hover:border-blue-500 transition-colors">
                    <input
                      type="checkbox"
                      checked={formData.nativeBanner}
                      onChange={(e) => setFormData({ ...formData, nativeBanner: e.target.checked })}
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <div>
                      <div className="font-medium text-xs text-slate-900 dark:text-white">4×1 Native Banner Grid</div>
                      <div className="text-[11px] text-slate-500">Underneath download articles</div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 cursor-pointer hover:border-blue-500 transition-colors">
                    <input
                      type="checkbox"
                      checked={formData.stickyBottom}
                      onChange={(e) => setFormData({ ...formData, stickyBottom: e.target.checked })}
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <div>
                      <div className="font-medium text-xs text-slate-900 dark:text-white">Mobile Social Bar (Sticky Bottom)</div>
                      <div className="text-[11px] text-slate-500">Floating high-conversion bar</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Publisher Keys & URLs */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Adsterra Direct Link & Scripts</h4>
                
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Adsterra Direct Link URL (Smartlink)
                  </label>
                  <input
                    type="url"
                    value={formData.directLinkUrl}
                    onChange={(e) => setFormData({ ...formData, directLinkUrl: e.target.value })}
                    placeholder="https://www.profitablecpmrate.com/your-direct-link"
                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-blue-500"
                  />
                  <span className="text-[11px] text-slate-500">Triggers on sponsored fast mirror buttons</span>
                </div>

                {!formData.demoMode && (
                  <>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                        728x90 / 320x50 Banner HTML/Script Code
                      </label>
                      <textarea
                        value={formData.banner728x90Code}
                        onChange={(e) => setFormData({ ...formData, banner728x90Code: e.target.value })}
                        placeholder="<script type='text/javascript' src='//...adsterra.../invoke.js'></script>"
                        rows={2}
                        className="w-full px-3 py-2 text-xs font-mono rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                        300x250 Rectangle Code
                      </label>
                      <textarea
                        value={formData.banner300x250Code}
                        onChange={(e) => setFormData({ ...formData, banner300x250Code: e.target.value })}
                        placeholder="<script ...></script>"
                        rows={2}
                        className="w-full px-3 py-2 text-xs font-mono rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-md transition-all active:scale-95 flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>Save Configuration</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60">
                <h4 className="font-bold text-blue-900 dark:text-blue-300 text-xs flex items-center gap-1.5 mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  100% Ready for Netlify Deployment
                </h4>
                <p className="text-xs text-blue-700 dark:text-blue-400 leading-relaxed">
                  This download portal includes complete Netlify configuration files (<code className="font-mono bg-blue-100 dark:bg-blue-900/60 px-1 py-0.5 rounded">public/_redirects</code> and <code className="font-mono bg-blue-100 dark:bg-blue-900/60 px-1 py-0.5 rounded">netlify.toml</code>) allowing instant one-click deployment to Netlify or GitHub.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-slate-900 dark:text-white text-xs">How to get your Adsterra Codes:</h4>
                <ol className="list-decimal list-inside text-xs space-y-2 text-slate-600 dark:text-slate-400">
                  <li>Log in to your <strong>Adsterra Publisher Account</strong> at <a href="https://adsterra.com" target="_blank" rel="noreferrer" className="text-blue-500 underline">adsterra.com</a>.</li>
                  <li>Click on <strong>"Websites" &rarr; "Add Website"</strong>, enter your Netlify domain (e.g. <code className="font-mono">your-download-app.netlify.app</code>).</li>
                  <li>Select your ad units: <strong>Native Banners, 728x90 Leaderboard, 300x250, Social Bar, and Direct Link</strong>.</li>
                  <li>Copy your snippet script codes and paste them directly into this panel or into <code className="font-mono">index.html</code>.</li>
                  <li>Switch off "Demo Mode" to start earning live CPM revenue!</li>
                </ol>
              </div>

              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">Sample Netlify Header Ad Code</span>
                  <button
                    onClick={copyNetlifySnippet}
                    className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-500 font-semibold"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied!' : 'Copy Snippet'}</span>
                  </button>
                </div>
                <pre className="p-3 bg-slate-900 text-slate-200 text-[11px] font-mono rounded-xl overflow-x-auto border border-slate-800">
{`<!-- Adsterra 728x90 Banner -->
<script type="text/javascript">
  atOptions = {
    'key' : '${formData.publisherId || "YOUR_ADSTERRA_KEY"}',
    'format' : 'iframe',
    'height' : 90,
    'width' : 728,
    'params' : {}
  };
</script>`}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
