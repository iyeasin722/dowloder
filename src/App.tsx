import React, { useState, useEffect, useMemo } from 'react';
import { 
  DownloadItem, 
  PageType, 
  AdsterraConfig, 
  Review, 
  Platform 
} from './types';
import { 
  DOWNLOADS_DATABASE, 
  CATEGORIES, 
  INITIAL_REVIEWS 
} from './data/downloads';
import { Header } from './components/Header';
import { DownloadCard } from './components/DownloadCard';
import { DownloadDetail } from './components/DownloadDetail';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { ContactPage } from './components/ContactPage';
import { DmcaPage } from './components/DmcaPage';
import { Footer } from './components/Footer';
import { BookmarksModal } from './components/BookmarksModal';
import { AdsterraSettingsModal } from './components/AdsterraSettingsModal';
import { AdsterraAd } from './components/AdsterraAd';
import {
  Search,
  SlidersHorizontal,
  Sparkles,
  ShieldCheck,
  Layers,
  LayoutGrid,
  Smartphone,
  Cpu,
  Gamepad2,
  Film,
  Filter,
  type LucideIcon
} from 'lucide-react';

/**
 * The category data carries an `iconName`, but nothing ever rendered it.
 * Map those names onto real lucide components.
 */
const CATEGORY_ICONS: Record<string, LucideIcon> = {
  LayoutGrid,
  Cpu,
  Smartphone,
  Gamepad2,
  Film,
  ShieldCheck
};

const CategoryIcon: React.FC<{ name: string; className?: string }> = ({ name, className }) => {
  const Icon = CATEGORY_ICONS[name] ?? Layers;
  return <Icon className={className} />;
};

const DEFAULT_AD_CONFIG: AdsterraConfig = {
  enabled: true,
  demoMode: true,
  topBanner: true,
  sidebarBanner: true,
  nativeBanner: true,
  stickyBottom: true,
  downloadInter: true,
  publisherId: 'adsterra_pub_demo',
  banner728x90Code: '',
  banner300x250Code: '',
  nativeBannerCode: '',
  directLinkUrl: 'https://adsterra.com'
};

const VALID_PAGES: PageType[] = ['home', 'download', 'privacy', 'contact', 'dmca', 'terms'];

/** Reads the current route out of the query string (?page=...&app=slug). */
function readRoute(): { page: PageType; item: DownloadItem | null } {
  const params = new URLSearchParams(window.location.search);
  const rawPage = params.get('page') as PageType | null;
  const slug = params.get('app');

  if (slug) {
    const item = DOWNLOADS_DATABASE.find(d => d.slug === slug || d.id === slug);
    if (item) return { page: 'download', item };
  }

  if (rawPage && VALID_PAGES.includes(rawPage) && rawPage !== 'download') {
    return { page: rawPage, item: null };
  }

  return { page: 'home', item: null };
}

export default function App() {
  // App navigation state — initialised from the URL so deep links and refreshes work
  const initialRoute = readRoute();
  const [currentPage, setCurrentPage] = useState<PageType>(initialRoute.page);
  const [selectedDownload, setSelectedDownload] = useState<DownloadItem | null>(initialRoute.item);
  
  // Filters & search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'popular' | 'newest' | 'rating' | 'size'>('popular');

  // Dark/Light Theme state
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('downloadhub_theme');
    if (saved) return saved === 'dark';
    return true; // Default dark mode
  });

  // Bookmarks state
  const [bookmarks, setBookmarks] = useState<DownloadItem[]>(() => {
    try {
      const saved = localStorage.getItem('downloadhub_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Reviews state
  const [reviews, setReviews] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem('downloadhub_reviews');
      return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  // Adsterra Configuration state
  const [adConfig, setAdConfig] = useState<AdsterraConfig>(() => {
    try {
      const saved = localStorage.getItem('downloadhub_ad_config');
      return saved ? JSON.parse(saved) : DEFAULT_AD_CONFIG;
    } catch {
      return DEFAULT_AD_CONFIG;
    }
  });

  // Modal open states
  const [isBookmarksOpen, setIsBookmarksOpen] = useState(false);
  const [isAdSettingsOpen, setIsAdSettingsOpen] = useState(false);

  // Sync theme to <html> class
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('downloadhub_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('downloadhub_theme', 'light');
    }
  }, [isDark]);

  // Sync bookmarks to localStorage
  useEffect(() => {
    localStorage.setItem('downloadhub_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  // Sync reviews to localStorage
  useEffect(() => {
    localStorage.setItem('downloadhub_reviews', JSON.stringify(reviews));
  }, [reviews]);

  // Sync adConfig to localStorage
  useEffect(() => {
    localStorage.setItem('downloadhub_ad_config', JSON.stringify(adConfig));
  }, [adConfig]);

  // Toggle bookmark helper
  const handleToggleBookmark = (item: DownloadItem) => {
    setBookmarks(prev => {
      const exists = prev.some(b => b.id === item.id);
      if (exists) {
        return prev.filter(b => b.id !== item.id);
      } else {
        return [...prev, item];
      }
    });
  };

  const handleRemoveBookmark = (id: string) => {
    setBookmarks(prev => prev.filter(b => b.id !== id));
  };

  // Add review handler
  const handleAddReview = (newReviewData: Omit<Review, 'id' | 'likes'>) => {
    const newRev: Review = {
      ...newReviewData,
      id: `rev-${Date.now()}`,
      likes: 1
    };
    setReviews(prev => [newRev, ...prev]);
  };

  // Push the current view into the address bar so refresh / share / SEO work
  const pushRoute = (page: PageType, item?: DownloadItem | null) => {
    const params = new URLSearchParams();
    if (page === 'download' && item) {
      params.set('app', item.slug);
    } else if (page !== 'home') {
      params.set('page', page);
    }
    const query = params.toString();
    const url = `${window.location.pathname}${query ? `?${query}` : ''}`;
    if (url !== `${window.location.pathname}${window.location.search}`) {
      window.history.pushState({ page, slug: item?.slug ?? null }, '', url);
    }
  };

  // Navigation handler
  const handleNavigate = (page: PageType) => {
    setCurrentPage(page);
    if (page !== 'download') setSelectedDownload(null);
    pushRoute(page, null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDownload = (item: DownloadItem) => {
    setSelectedDownload(item);
    setCurrentPage('download');
    pushRoute('download', item);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Keep browser back / forward buttons in sync with app state
  useEffect(() => {
    const handlePopState = () => {
      const { page, item } = readRoute();
      setCurrentPage(page);
      setSelectedDownload(item);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Keep the document title / canonical description in sync with the view
  useEffect(() => {
    const titles: Record<PageType, string> = {
      home: 'DownloadHub - Free Software, Apps & Games Portal',
      download: selectedDownload
        ? `${selectedDownload.title} v${selectedDownload.version} - Free Download | DownloadHub`
        : 'DownloadHub',
      privacy: 'Privacy Policy | DownloadHub',
      contact: 'Contact Support | DownloadHub',
      dmca: 'DMCA Copyright Policy | DownloadHub',
      terms: 'Terms of Use | DownloadHub'
    };
    document.title = titles[currentPage];
  }, [currentPage, selectedDownload]);

  // Filtered & Sorted downloads
  const filteredDownloads = useMemo(() => {
    return DOWNLOADS_DATABASE.filter(item => {
      // Search match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesDesc = item.shortDesc.toLowerCase().includes(q);
        const matchesTags = item.tags.some(t => t.toLowerCase().includes(q));
        const matchesDev = item.developer.toLowerCase().includes(q);
        if (!matchesTitle && !matchesDesc && !matchesTags && !matchesDev) {
          return false;
        }
      }

      // Category match
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }

      // Platform match
      if (selectedPlatform !== 'all') {
        const platMatch = item.platform.some(p => p.toLowerCase() === selectedPlatform.toLowerCase());
        if (!platMatch) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'popular') return b.downloadsCount - a.downloadsCount;
      if (sortBy === 'newest') return new Date(b.updatedDate).getTime() - new Date(a.updatedDate).getTime();
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'size') {
        const sizeA = parseFloat(a.fileSize) * (a.fileSize.includes('GB') ? 1024 : 1);
        const sizeB = parseFloat(b.fileSize) * (b.fileSize.includes('GB') ? 1024 : 1);
        return sizeA - sizeB;
      }
      return 0;
    });
  }, [searchQuery, selectedCategory, selectedPlatform, sortBy]);

  // Featured Downloads for Hero Carousel
  const featuredList = useMemo(() => {
    return DOWNLOADS_DATABASE.filter(d => d.isFeatured);
  }, []);

  const activeCategory = useMemo(
    () => CATEGORIES.find(c => c.slug === selectedCategory),
    [selectedCategory]
  );

  // Derive the platform filter list from the catalogue so it can't list
  // platforms that have no downloads (or miss ones that do).
  const platformsList = useMemo(() => {
    const order: Platform[] = ['Windows', 'Android', 'macOS', 'Linux', 'iOS', 'Web'];
    const present = new Set(DOWNLOADS_DATABASE.flatMap(d => d.platform));
    return ['all', ...order.filter(p => present.has(p))];
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-blue-500 selection:text-white transition-colors duration-200">
      
      {/* Header */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isDark={isDark}
        onToggleTheme={() => setIsDark(!isDark)}
        bookmarksCount={bookmarks.length}
        onOpenBookmarks={() => setIsBookmarksOpen(true)}
        onOpenAdSettings={() => setIsAdSettingsOpen(true)}
        adConfig={adConfig}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {currentPage === 'privacy' && (
          <PrivacyPolicy 
            onBackToHome={() => handleNavigate('home')} 
            onNavigateContact={() => handleNavigate('contact')} 
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage 
            onBackToHome={() => handleNavigate('home')} 
          />
        )}

        {currentPage === 'dmca' && (
          <DmcaPage 
            onBackToHome={() => handleNavigate('home')} 
            onNavigateContact={() => handleNavigate('contact')} 
          />
        )}

        {currentPage === 'download' && selectedDownload && (
          <DownloadDetail
            item={selectedDownload}
            onBack={() => handleNavigate('home')}
            onSelectRelated={handleSelectDownload}
            allDownloads={DOWNLOADS_DATABASE}
            adConfig={adConfig}
            isBookmarked={bookmarks.some(b => b.id === selectedDownload.id)}
            onToggleBookmark={handleToggleBookmark}
            reviews={reviews}
            onAddReview={handleAddReview}
          />
        )}

        {currentPage === 'home' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8 animate-fade-in">
            
            {/* Top Leaderboard Adsterra Placement */}
            {adConfig.topBanner && (
              <AdsterraAd type="leaderboard" config={adConfig} />
            )}

            {/* Hero Section */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-800 to-slate-900 text-white p-6 sm:p-10 shadow-2xl">
              {/* Background ambient glow */}
              <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-blue-500/20 blur-3xl pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none"></div>

              <div className="relative z-10 max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-blue-200">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>100% Virus-Free • Verified Checksums • Direct Links</span>
                </div>

                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                  Free, Fast & Secure <br className="hidden sm:inline" />
                  <span className="bg-gradient-to-r from-blue-300 via-sky-200 to-amber-200 bg-clip-text text-transparent">
                    Software & APK Downloads
                  </span>
                </h1>

                <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed max-w-2xl">
                  Discover verified open-source programs, Android APKs, gaming utilities, and system tools with zero adware, fast CDN mirrors, and verified MD5 hashes.
                </p>

                {/* Quick Search in Hero */}
                <div className="pt-2">
                  <div className="relative max-w-xl">
                    <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search VLC, 7-Zip, Nova Launcher, OBS Studio..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-12 pr-4 py-3.5 text-xs sm:text-sm rounded-2xl bg-white text-slate-900 placeholder:text-slate-400 shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-400/40 font-medium"
                    />
                  </div>
                </div>

                {/* Popular Search Tags */}
                <div className="flex items-center gap-2 flex-wrap text-xs text-blue-200/90 pt-1">
                  <span className="font-semibold text-white">Popular:</span>
                  {['VLC Player', '7-Zip', 'KeePassXC', 'Nova Launcher', 'RetroArch', 'Mindustry'].map(tag => (
                    <button
                      key={tag}
                      onClick={() => setSearchQuery(tag)}
                      className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-[11px] font-medium"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Category Navigation Pills */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-blue-500" />
                  <span>Browse by Category</span>
                </h2>
                <span className="text-xs text-slate-400">{CATEGORIES.length} Categories</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                {CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat.slug;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setSelectedCategory(cat.slug);
                        setSearchQuery('');
                      }}
                      className={`flex flex-col p-3 rounded-2xl border text-left transition-all duration-150 ${
                        isActive
                          ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20 scale-[1.02]'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-blue-500/50'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1.5 min-w-0">
                        <CategoryIcon
                          name={cat.iconName}
                          className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-blue-500'}`}
                        />
                        <span className={`text-xs font-bold truncate ${isActive ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                          {cat.name}
                        </span>
                      </div>
                      <span className={`text-[10px] ${isActive ? 'text-blue-100' : 'text-slate-400'}`}>
                        {cat.itemCount} {cat.itemCount === 1 ? 'item' : 'items'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filter & Sorting Controls */}
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
              
              {/* Platform Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
                <span className="text-xs font-semibold text-slate-400 mr-1 flex items-center gap-1">
                  <Filter className="w-3.5 h-3.5" /> Platform:
                </span>
                {platformsList.map(plat => (
                  <button
                    key={plat}
                    onClick={() => setSelectedPlatform(plat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                      selectedPlatform === plat
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {plat === 'all' ? 'All Platforms' : plat}
                  </button>
                ))}
              </div>

              {/* Sort Selector */}
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                  <SlidersHorizontal className="w-3.5 h-3.5" /> Sort:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-3 py-1.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-blue-500"
                >
                  <option value="popular">Most Popular</option>
                  <option value="newest">Recently Updated</option>
                  <option value="rating">Top Rated</option>
                  <option value="size">Smallest File Size</option>
                </select>
              </div>
            </div>

            {/* Featured Highlight Row */}
            {selectedCategory === 'all' && !searchQuery && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span>Featured & Editor's Picks</span>
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {featuredList.slice(0, 3).map(item => (
                    <DownloadCard
                      key={item.id}
                      item={item}
                      onSelect={handleSelectDownload}
                      isBookmarked={bookmarks.some(b => b.id === item.id)}
                      onToggleBookmark={handleToggleBookmark}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Main Downloads Catalog Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                    {searchQuery
                      ? `Search Results for "${searchQuery}"`
                      : selectedCategory !== 'all'
                        ? activeCategory?.name ?? 'Downloads'
                        : 'All Software & Downloads'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Showing {filteredDownloads.length} verified packages
                  </p>
                </div>

                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                  >
                    Clear Search
                  </button>
                )}
              </div>

              {filteredDownloads.length === 0 ? (
                <div className="py-16 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                  <Search className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto" />
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">No downloads found</h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    We couldn't find any software matching your query. Try different keywords or switch platform filters.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                      setSelectedPlatform('all');
                    }}
                    className="px-4 py-2 bg-blue-600 text-white font-bold text-xs rounded-xl shadow-md"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filteredDownloads.map(item => (
                    <DownloadCard
                      key={item.id}
                      item={item}
                      onSelect={handleSelectDownload}
                      isBookmarked={bookmarks.some(b => b.id === item.id)}
                      onToggleBookmark={handleToggleBookmark}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Adsterra Native 4x1 Banner Grid Placement */}
            {adConfig.nativeBanner && (
              <AdsterraAd type="native-banner" config={adConfig} />
            )}

            {/* DownloadHub Trust & Quality Seal */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-950 to-blue-950 text-white border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">Guaranteed Clean & Original Binaries</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    We verify every software hash directly from developer releases. No installers, no bundled bloatware.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  onClick={() => handleNavigate('privacy')}
                  className="px-4 py-2 text-xs font-bold text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors"
                >
                  Privacy Policy
                </button>
                <button
                  onClick={() => handleNavigate('contact')}
                  className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-colors shadow-md"
                >
                  Report an Issue
                </button>
              </div>
            </div>

          </div>
        )}
      </main>

      {/* Sticky Bottom Adsterra Social Bar on Mobile / Desktop */}
      {adConfig.stickyBottom && (
        <AdsterraAd type="social-bar" config={adConfig} />
      )}

      {/* Bookmarks Drawer / Modal */}
      <BookmarksModal
        isOpen={isBookmarksOpen}
        onClose={() => setIsBookmarksOpen(false)}
        bookmarks={bookmarks}
        onRemoveBookmark={handleRemoveBookmark}
        onSelectDownload={handleSelectDownload}
      />

      {/* Adsterra Monetization & Netlify Configuration Manager Modal */}
      <AdsterraSettingsModal
        isOpen={isAdSettingsOpen}
        onClose={() => setIsAdSettingsOpen(false)}
        config={adConfig}
        onSaveConfig={setAdConfig}
      />

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onSelectCategory={(slug) => {
          setSelectedCategory(slug);
          setSearchQuery('');
          handleNavigate('home');
        }}
        onOpenAdSettings={() => setIsAdSettingsOpen(true)}
      />
    </div>
  );
}
