export type Platform = 'Windows' | 'Android' | 'macOS' | 'Linux' | 'iOS' | 'Web';

export type LicenseType = 'Free' | 'Open Source' | 'Freemium' | 'Trial';

export interface SystemRequirements {
  os: string;
  ram: string;
  storage: string;
  cpu: string;
}

export interface ChangelogItem {
  version: string;
  date: string;
  notes: string[];
}

export interface MirrorLink {
  name: string;
  server: string;
  speed: string;
  url: string;
}

export interface DownloadItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  platform: Platform[];
  icon: string;
  shortDesc: string;
  description: string;
  version: string;
  fileSize: string;
  releaseDate: string;
  updatedDate: string;
  downloadsCount: number;
  rating: number;
  reviewsCount: number;
  developer: string;
  license: LicenseType;
  md5Checksum: string;
  sha256Checksum: string;
  virusTotalClean: boolean;
  downloadUrl: string;
  mirrors: MirrorLink[];
  screenshots: string[];
  features: string[];
  systemRequirements: SystemRequirements;
  changelog: ChangelogItem[];
  tags: string[];
  isFeatured?: boolean;
  isTrending?: boolean;
  isEditorChoice?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  iconName: string;
  description: string;
  itemCount: number;
}

export interface AdsterraConfig {
  enabled: boolean;
  demoMode: boolean;
  topBanner: boolean;
  sidebarBanner: boolean;
  nativeBanner: boolean;
  stickyBottom: boolean;
  downloadInter: boolean;
  publisherId: string;
  banner728x90Code: string;
  banner300x250Code: string;
  nativeBannerCode: string;
  directLinkUrl: string;
}

export interface Review {
  id: string;
  downloadId: string;
  author: string;
  avatar?: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  likes: number;
}

export interface ContactSubmission {
  name: string;
  email: string;
  subject: string;
  targetApp?: string;
  message: string;
}

export type PageType = 'home' | 'download' | 'privacy' | 'contact' | 'dmca' | 'terms';
