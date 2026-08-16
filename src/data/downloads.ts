import { DownloadItem, Category, Review } from '../types';

const CATEGORY_DEFINITIONS: Omit<Category, 'itemCount'>[] = [
  {
    id: 'all',
    name: 'All Downloads',
    slug: 'all',
    iconName: 'LayoutGrid',
    description: 'Browse all available safe verified software, games and apps'
  },
  {
    id: 'software',
    name: 'Software & Tools',
    slug: 'software',
    iconName: 'Cpu',
    description: 'Essential utility programs, system boosters and productivity tools'
  },
  {
    id: 'apps',
    name: 'Android APKs',
    slug: 'apps',
    iconName: 'Smartphone',
    description: 'Direct APK downloads for Android smartphones and tablets'
  },
  {
    id: 'games',
    name: 'Games & Modpacks',
    slug: 'games',
    iconName: 'Gamepad2',
    description: 'Free games, open-source RPGs, racing simulators and sandbox games'
  },
  {
    id: 'multimedia',
    name: 'Media & Audio',
    slug: 'multimedia',
    iconName: 'Film',
    description: 'Video players, audio editors, screen recorders and converters'
  },
  {
    id: 'security',
    name: 'Security & Privacy',
    slug: 'security',
    iconName: 'ShieldCheck',
    description: 'VPN clients, password vaults, encryption tools and antimalware'
  }
];

export const DOWNLOADS_DATABASE: DownloadItem[] = [
  {
    id: 'vlc-player-pro',
    title: 'VLC Media Player Pro',
    slug: 'vlc-media-player-pro',
    category: 'multimedia',
    platform: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    icon: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=150&auto=format&fit=crop&q=80',
    shortDesc: 'The ultimate universal multimedia player for all video and audio formats with hardware acceleration.',
    description: 'VLC Media Player is a free and open-source cross-platform multimedia player that plays most multimedia files as well as DVDs, Audio CDs, VCDs, and various streaming protocols without needing external codec packs.',
    version: '3.0.21',
    fileSize: '42.8 MB',
    releaseDate: '2026-05-12',
    updatedDate: '2026-07-28',
    downloadsCount: 1428500,
    rating: 4.9,
    reviewsCount: 3820,
    developer: 'VideoLAN Project',
    license: 'Open Source',
    md5Checksum: 'a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2',
    sha256Checksum: '9e1b7f290d2358bc72cfb01859c259837a7b87612f0e4b859e9a4f6d37b120c1',
    virusTotalClean: true,
    downloadUrl: 'https://get.videolan.org/vlc/last/win64/vlc-3.0.21-win64.exe',
    mirrors: [
      { name: 'Fast CDN Mirror (US)', server: 'Cloudflare Edge', speed: '10 Gbps', url: '#' },
      { name: 'Direct Mirror (EU)', server: 'Frankfurt Hub', speed: '5 Gbps', url: '#' },
      { name: 'SourceForge Mirror', server: 'Global Node', speed: '1 Gbps', url: '#' }
    ],
    screenshots: [
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80'
    ],
    features: [
      'Plays all files, discs, webcams, devices, and streams',
      'No codec packs needed - supports MPEG-2, MPEG-4, H.264, MKV, WebM, WMV, MP3',
      'Hardware decoding on most platforms for 4K / 8K playback',
      'Advanced subtitle synchronization, audio filters, and video effects'
    ],
    systemRequirements: {
      os: 'Windows 10/11 (64-bit), macOS 11+, Android 7.0+',
      ram: '2 GB minimum (4 GB recommended for 4K)',
      storage: '100 MB free hard disk space',
      cpu: 'Intel Core i3 / AMD Ryzen 3 or higher'
    },
    changelog: [
      {
        version: '3.0.21',
        date: '2026-07-28',
        notes: [
          'Fixed hardware decoding crashes on AV1 streams',
          'Improved subtitle rendering for Arabic and Asian fonts',
          'Optimized memory usage during multi-audio track switching'
        ]
      },
      {
        version: '3.0.20',
        date: '2026-04-15',
        notes: [
          'Security updates for libarchive and webvtt parsers',
          'Added native support for macOS ARM M-series architecture'
        ]
      }
    ],
    tags: ['Video Player', 'Audio', 'Open Source', 'Codec Free', '4K Support'],
    isFeatured: true,
    isTrending: true,
    isEditorChoice: true
  },
  {
    id: '7zip-ultra-archiver',
    title: '7-Zip Ultra Archiver',
    slug: '7zip-ultra-archiver',
    category: 'software',
    platform: ['Windows', 'Linux', 'macOS'],
    icon: 'https://images.unsplash.com/photo-1618042164219-62c820f10723?w=150&auto=format&fit=crop&q=80',
    shortDesc: 'High-ratio file archiver with AES-256 encryption and support for 7z, ZIP, RAR, TAR, GZ, and ISO.',
    description: '7-Zip is a powerful open source file archiver with a high compression ratio in 7z format with LZMA and LZMA2 compression. It provides rock-solid data compression, fast multi-threaded performance, and strong AES-256 encryption.',
    version: '24.08',
    fileSize: '1.9 MB',
    releaseDate: '2026-06-10',
    updatedDate: '2026-08-02',
    downloadsCount: 2890000,
    rating: 4.95,
    reviewsCount: 5410,
    developer: 'Igor Pavlov',
    license: 'Open Source',
    md5Checksum: 'c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6',
    sha256Checksum: '4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b',
    virusTotalClean: true,
    downloadUrl: 'https://www.7-zip.org/a/7z2408-x64.exe',
    mirrors: [
      { name: 'Official Direct Mirror (x64)', server: 'Official Cluster', speed: 'Fast', url: '#' },
      { name: 'Secondary Mirror (ARM64)', server: 'Global Edge', speed: 'Fast', url: '#' },
      { name: 'Portable ZIP Archive', server: 'Direct Storage', speed: 'Fast', url: '#' }
    ],
    screenshots: [
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80'
    ],
    features: [
      'High compression ratio in 7z format with LZMA and LZMA2 compression',
      'Strong AES-256 encryption in 7z and ZIP formats',
      'Self-extracting capability for 7z format',
      'Integration with Windows Shell and powerful command line version'
    ],
    systemRequirements: {
      os: 'Windows 7/8/10/11 / Linux / macOS',
      ram: '512 MB RAM',
      storage: '10 MB disk space',
      cpu: 'Any x86 / x64 / ARM processor'
    },
    changelog: [
      {
        version: '24.08',
        date: '2026-08-02',
        notes: [
          'Increased compression speed for LZMA/LZMA2 on 16+ core CPUs',
          'Fixed unpacking of corrupt TAR and ZSTD headers',
          'Context menu optimization for Windows 11 Fluent UI'
        ]
      }
    ],
    tags: ['Archiver', 'ZIP', 'RAR Extractor', 'Compression', 'Utility'],
    isFeatured: true,
    isTrending: false,
    isEditorChoice: true
  },
  {
    id: 'obs-studio-live',
    title: 'OBS Studio Broadcaster',
    slug: 'obs-studio-broadcaster',
    category: 'multimedia',
    platform: ['Windows', 'macOS', 'Linux'],
    icon: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=150&auto=format&fit=crop&q=80',
    shortDesc: 'Free and open source software for video recording and live streaming to YouTube, Twitch, and Kick.',
    description: 'OBS Studio is an industry-standard open source program for video capturing, compositing, encoding, and live broadcasting. Equipped with powerful audio mixing, scene transitions, and hardware encoding plugins.',
    version: '30.2.2',
    fileSize: '128.4 MB',
    releaseDate: '2026-04-20',
    updatedDate: '2026-07-15',
    downloadsCount: 980400,
    rating: 4.85,
    reviewsCount: 2190,
    developer: 'OBS Project',
    license: 'Open Source',
    md5Checksum: 'f1e2d3c4b5a697887766554433221100',
    sha256Checksum: '112233445566778899aabbccddeeff00112233445566778899aabbccddeeff00',
    virusTotalClean: true,
    downloadUrl: 'https://cdn-fastly.obsproject.com/downloads/OBS-Studio-30.2.2-Full-Installer-x64.exe',
    mirrors: [
      { name: 'Fast US Content Delivery', server: 'Fastly CDN', speed: '10 Gbps', url: '#' },
      { name: 'GitHub Release Mirror', server: 'GitHub CDN', speed: '5 Gbps', url: '#' }
    ],
    screenshots: [
      'https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80'
    ],
    features: [
      'Real-time high-performance video/audio capturing and mixing',
      'Intuitive audio mixer with per-source filters (noise gate, noise suppression, gain)',
      'Modular Dock UI allowing you to rearrange layout entirely',
      'Stream directly to Twitch, YouTube, Kick, Facebook Live and custom RTMP'
    ],
    systemRequirements: {
      os: 'Windows 10/11 64-bit, macOS 12+, Ubuntu 22.04+',
      ram: '8 GB RAM minimum',
      storage: '2 GB disk space',
      cpu: 'Intel i5 4th Gen / AMD Ryzen 5 or Apple Silicon'
    },
    changelog: [
      {
        version: '30.2.2',
        date: '2026-07-15',
        notes: [
          'Enhanced NVENC AV1 and HEVC encoder stability',
          'Fixed virtual camera freezing on Zoom and Teams'
        ]
      }
    ],
    tags: ['Streaming', 'Screen Recorder', 'Twitch', 'YouTube', 'Broadcaster'],
    isFeatured: true,
    isTrending: true,
    isEditorChoice: true
  },
  {
    id: 'mindustry-rts-game',
    title: 'Mindustry: Factory Defense RTS',
    slug: 'mindustry-factory-defense-rts',
    category: 'games',
    platform: ['Windows', 'Android', 'macOS', 'Linux', 'iOS'],
    icon: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=150&auto=format&fit=crop&q=80',
    shortDesc: 'Addictive sandbox tower-defense and logistics factory building game with multiplayer co-op.',
    description: 'Mindustry is a hybrid tower-defense sandbox factory game. Create elaborate supply chains of conveyor belts to feed ammo into your turrets, produce materials to build, and defend your structures from waves of enemy robots.',
    version: 'v146.2',
    fileSize: '68.5 MB',
    releaseDate: '2026-03-10',
    updatedDate: '2026-08-01',
    downloadsCount: 540300,
    rating: 4.92,
    reviewsCount: 1640,
    developer: 'Anuke (Open Source Game)',
    license: 'Open Source',
    md5Checksum: 'b9a8c7d6e5f4a3b2c1d0e9f8a7b6c5d4',
    sha256Checksum: '5566778899aabbccddeeff00112233445566778899aabbccddeeff0011223344',
    virusTotalClean: true,
    downloadUrl: 'https://github.com/Anuken/Mindustry/releases/download/v146.2/Mindustry.jar',
    mirrors: [
      { name: 'PC Standalone (.exe)', server: 'Direct CDN', speed: 'Fast', url: '#' },
      { name: 'Android APK (Direct)', server: 'APK Mirror', speed: 'Fast', url: '#' },
      { name: 'Itch.io Package', server: 'Itch Cloud', speed: 'Standard', url: '#' }
    ],
    screenshots: [
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1563089145-599997674d42?w=800&auto=format&fit=crop&q=80'
    ],
    features: [
      'Campaign mode across two entire planets: Serpulo and Erekir',
      'Over 250 technology blocks: conveyors, drills, pipelines, turrets, and logic processors',
      'Cross-platform multiplayer (PC & Android play together seamlessly)',
      'Built-in map editor, custom wave creator, and mod repository'
    ],
    systemRequirements: {
      os: 'Windows 10/11, Android 6.0+, macOS, Linux',
      ram: '2 GB RAM',
      storage: '200 MB disk space',
      cpu: 'Dual-core 1.8 GHz'
    },
    changelog: [
      {
        version: 'v146.2',
        date: '2026-08-01',
        notes: [
          'Rebalanced liquid cooling mechanics for tier 4 turrets',
          'Improved pathfinding performance on massive 500x500 maps'
        ]
      }
    ],
    tags: ['Strategy', 'Tower Defense', 'Factory', 'Multiplayer', 'Indie'],
    isFeatured: true,
    isTrending: true,
    isEditorChoice: false
  },
  {
    id: 'supertuxkart-racing',
    title: 'SuperTuxKart 3D Racing',
    slug: 'supertuxkart-3d-racing',
    category: 'games',
    platform: ['Windows', 'macOS', 'Linux', 'Android'],
    icon: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=150&auto=format&fit=crop&q=80',
    shortDesc: 'Fast-paced 3D arcade kart racer with over 20 colorful tracks and split-screen multiplayer.',
    description: 'SuperTuxKart is a 3D open-source arcade racing game featuring Tux and his friends. Battle with funny weapons, drift around challenging hairpin curves, and race in Grand Prix tournaments against intelligent AI or online players.',
    version: '1.5.0',
    fileSize: '710 MB',
    releaseDate: '2026-01-25',
    updatedDate: '2026-06-30',
    downloadsCount: 412000,
    rating: 4.8,
    reviewsCount: 970,
    developer: 'SuperTuxKart Team',
    license: 'Free',
    md5Checksum: '778899aabbccddeeff00112233445566',
    sha256Checksum: '99887766554433221100ffeeddccbbaa99887766554433221100ffeeddccbbaa',
    virusTotalClean: true,
    downloadUrl: 'https://sourceforge.net/projects/supertuxkart/files/SuperTuxKart/1.5/supertuxkart-1.5-win64.exe',
    mirrors: [
      { name: 'SourceForge Global CDN', server: 'SF Hub', speed: '10 Gbps', url: '#' },
      { name: 'GitHub Releases', server: 'GitHub', speed: '5 Gbps', url: '#' }
    ],
    screenshots: [
      'https://images.unsplash.com/photo-1552824796-031dd95e3489?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=800&auto=format&fit=crop&q=80'
    ],
    features: [
      'Story mode with boss battles and rescue missions',
      'Over 20 official tracks across alien worlds, pirate coves, and snowy mountains',
      'Multiple game modes: Time Trial, Follow the Leader, Soccer, Ghost Race',
      'Full gamepad and steering wheel support'
    ],
    systemRequirements: {
      os: 'Windows 10/11, macOS 10.15+, Ubuntu Linux',
      ram: '4 GB RAM',
      storage: '1.2 GB disk space',
      cpu: 'Intel Core i3 3.0 GHz / AMD equivalent with OpenGL 3.3 support'
    },
    changelog: [
      {
        version: '1.5.0',
        date: '2026-06-30',
        notes: [
          'Upgraded graphics renderer with PBR dynamic lighting',
          'Two brand new tournament tracks: Neon Cyberway & Coral Reef'
        ]
      }
    ],
    tags: ['Racing', 'Arcade', 'Split Screen', 'Family', '3D Game'],
    isFeatured: false,
    isTrending: false,
    isEditorChoice: false
  },
  {
    id: 'keepassxc-vault',
    title: 'KeePassXC Password Vault',
    slug: 'keepassxc-password-vault',
    category: 'security',
    platform: ['Windows', 'macOS', 'Linux'],
    icon: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=150&auto=format&fit=crop&q=80',
    shortDesc: 'Secure, offline, open-source password manager with AES-256 and Argon2 key derivation.',
    description: 'KeePassXC stores your passwords, 2FA authenticator seeds, and secure notes in an encrypted database that lives entirely on your own device. No cloud vendor lock-in, zero telemetry, and seamless browser auto-fill extension integration.',
    version: '2.7.9',
    fileSize: '41.2 MB',
    releaseDate: '2026-05-18',
    updatedDate: '2026-07-22',
    downloadsCount: 760500,
    rating: 4.96,
    reviewsCount: 2310,
    developer: 'KeePassXC Team',
    license: 'Open Source',
    md5Checksum: 'a1b2c3d4e5f60718293a4b5c6d7e8f90',
    sha256Checksum: 'abcdef0123456789abcdef0123456789abcdef0123456789abcdef0123456789',
    virusTotalClean: true,
    downloadUrl: 'https://github.com/keepassxreboot/keepassxc/releases/download/2.7.9/KeePassXC-2.7.9-Win64.msi',
    mirrors: [
      { name: 'Official MSI Installer (x64)', server: 'GitHub Release', speed: 'Fast', url: '#' },
      { name: 'Portable ZIP Version', server: 'Fast Edge', speed: 'Fast', url: '#' },
      { name: 'macOS DMG (Universal)', server: 'Cloud Mirror', speed: 'Fast', url: '#' }
    ],
    screenshots: [
      'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=800&auto=format&fit=crop&q=80'
    ],
    features: [
      'Encrypted with 256-bit AES-KDBX4 format and Argon2 key derivation',
      'Built-in TOTP / 2FA software token generator',
      'Browser extensions for Chrome, Firefox, Edge, and Brave with secure native messaging',
      'YubiKey hardware token and Challenge-Response support'
    ],
    systemRequirements: {
      os: 'Windows 10/11 (64-bit), macOS 11+, Linux',
      ram: '1 GB RAM',
      storage: '100 MB disk space',
      cpu: 'Any modern 64-bit CPU'
    },
    changelog: [
      {
        version: '2.7.9',
        date: '2026-07-22',
        notes: [
          'Added passkey hardware credential preview',
          'Resolved database lock delay on network-attached storage'
        ]
      }
    ],
    tags: ['Password Manager', 'Security', 'Encryption', '2FA', 'Open Source'],
    isFeatured: true,
    isTrending: false,
    isEditorChoice: true
  },
  {
    id: 'gimp-photo-suite',
    title: 'GIMP Professional Photo Editor',
    slug: 'gimp-professional-photo-editor',
    category: 'multimedia',
    platform: ['Windows', 'macOS', 'Linux'],
    icon: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=150&auto=format&fit=crop&q=80',
    shortDesc: 'Full-featured image manipulation, photo retouching, and digital artwork suite.',
    description: 'GIMP (GNU Image Manipulation Program) is an extensible graphic suite for tasks such as photo retouching, image composition, raster artwork creation, layer blending, and format conversion.',
    version: '3.0.0-RC2',
    fileSize: '312 MB',
    releaseDate: '2026-04-05',
    updatedDate: '2026-08-05',
    downloadsCount: 1650000,
    rating: 4.82,
    reviewsCount: 3950,
    developer: 'The GIMP Development Team',
    license: 'Open Source',
    md5Checksum: '1234567890abcdef1234567890abcdef',
    sha256Checksum: 'fedcba0987654321fedcba0987654321fedcba0987654321fedcba0987654321',
    virusTotalClean: true,
    downloadUrl: 'https://download.gimp.org/gimp/v3.0/windows/gimp-3.0.0-RC2-setup.exe',
    mirrors: [
      { name: 'GIMP Official HTTPS Mirror', server: 'Direct GNOME', speed: 'High Speed', url: '#' },
      { name: 'Mirror US East', server: 'Princeton CDN', speed: 'Fast', url: '#' }
    ],
    screenshots: [
      'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&auto=format&fit=crop&q=80'
    ],
    features: [
      'Non-destructive editing with GEGL filters and node graphs',
      'Advanced color management (sRGB, AdobeRGB, CMYK proofing, High Dynamic Range 32-bit float)',
      'Customizable interface with dockable dialogs and tablet pressure support',
      'Comprehensive plugin ecosystem in Python 3, C, and Lua'
    ],
    systemRequirements: {
      os: 'Windows 10/11, macOS 11+, Linux',
      ram: '4 GB RAM (8 GB+ recommended)',
      storage: '1 GB disk space',
      cpu: 'Multi-core 2.0 GHz'
    },
    changelog: [
      {
        version: '3.0.0-RC2',
        date: '2026-08-05',
        notes: [
          'Full GTK3 UI modernization with dark mode high-DPI scaling',
          'Added native multi-layer selection and grouping operations'
        ]
      }
    ],
    tags: ['Photo Editor', 'Graphic Design', 'Drawing', 'Photoshop Alternative'],
    isFeatured: false,
    isTrending: true,
    isEditorChoice: true
  },
  {
    id: 'retroarch-emulator',
    title: 'RetroArch Multi-System Emulator',
    slug: 'retroarch-multi-system-emulator',
    category: 'apps',
    platform: ['Android', 'Windows', 'Linux', 'macOS', 'iOS'],
    icon: 'https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=150&auto=format&fit=crop&q=80',
    shortDesc: 'Universal frontend for classic gaming consoles, shaders, netplay, and rewind.',
    description: 'RetroArch enables you to run classic games on a wide range of computers and consoles through its slick graphical interface. Features next-frame response times, run-ahead input latency reduction, dynamic shaders, and cross-platform netplay.',
    version: '1.19.1',
    fileSize: '185 MB',
    releaseDate: '2026-03-29',
    updatedDate: '2026-07-10',
    downloadsCount: 890000,
    rating: 4.88,
    reviewsCount: 1820,
    developer: 'Libretro Organization',
    license: 'Open Source',
    md5Checksum: '3344556677889900aabbccddeeff1122',
    sha256Checksum: '2233445566778899aabbccddeeff00112233445566778899aabbccddeeff0011',
    virusTotalClean: true,
    downloadUrl: 'https://buildbot.libretro.com/stable/1.19.1/android/RetroArch_64_AArch64.apk',
    mirrors: [
      { name: 'Android APK 64-bit (Direct)', server: 'Libretro Buildbot', speed: 'Fast', url: '#' },
      { name: 'Windows 64-bit Installer', server: 'CDN Edge', speed: 'Fast', url: '#' },
      { name: 'Steam Edition Package', server: 'Global Valve Node', speed: 'Fast', url: '#' }
    ],
    screenshots: [
      'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&auto=format&fit=crop&q=80'
    ],
    features: [
      'Over 80 emulation cores (NES, SNES, GBA, PS1, N64, Dreamcast, PSP, Genesis)',
      'Sub-frame input response with Run-Ahead latency reduction',
      'Advanced CRT, scanline, and upscale shaders (Slang & GLSL)',
      'Automatic joypad configuration with rumble and motion gyro controls'
    ],
    systemRequirements: {
      os: 'Android 8.0+ / Windows 10/11 / macOS / Linux',
      ram: '2 GB RAM',
      storage: '500 MB space',
      cpu: 'OpenGL ES 3.0 or Vulkan capable GPU'
    },
    changelog: [
      {
        version: '1.19.1',
        date: '2026-07-10',
        notes: [
          'Added automatic save-state cloud sync over WebDAV',
          'Improved Bluetooth controller reconnection stability on Android 14+'
        ]
      }
    ],
    tags: ['Emulator', 'Retro Gaming', 'Android APK', 'Arcade', 'Libretro'],
    isFeatured: true,
    isTrending: true,
    isEditorChoice: true
  },
  {
    id: 'tor-browser-privacy',
    title: 'Tor Browser Ultra Shield',
    slug: 'tor-browser-ultra-shield',
    category: 'security',
    platform: ['Windows', 'macOS', 'Linux', 'Android'],
    icon: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=150&auto=format&fit=crop&q=80',
    shortDesc: 'Defend yourself against tracking, surveillance, and censorship with onion routing.',
    description: 'Tor Browser isolates each website you visit so third-party trackers and ads cannot follow you. Any cookies automatically clear when you finish browsing. Your traffic is relayed and encrypted three times across the decentralized Tor network.',
    version: '13.5.3',
    fileSize: '96.4 MB',
    releaseDate: '2026-06-01',
    updatedDate: '2026-08-08',
    downloadsCount: 1120000,
    rating: 4.89,
    reviewsCount: 2780,
    developer: 'The Tor Project',
    license: 'Open Source',
    md5Checksum: '445566778899aabbccddeeff00112233',
    sha256Checksum: '3344556677889900112233445566778899001122334455667788990011223344',
    virusTotalClean: true,
    downloadUrl: 'https://www.torproject.org/dist/torbrowser/13.5.3/tor-browser-windows-x86_64-portable-13.5.3.exe',
    mirrors: [
      { name: 'Tor Project Primary HTTPS', server: 'Tor Fast Server', speed: 'Fast', url: '#' },
      { name: 'EFF Mirror (US)', server: 'EFF San Francisco', speed: 'Fast', url: '#' }
    ],
    screenshots: [
      'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80'
    ],
    features: [
      'Block trackers and isolate third-party cookies per domain',
      'Resist fingerprinting by presenting identical browser profiles to web servers',
      'Multi-layered onion encryption routing across volunteer nodes',
      'Bypass regional censorship and blocked web resources safely'
    ],
    systemRequirements: {
      os: 'Windows 10/11, macOS 10.15+, Linux, Android 7.0+',
      ram: '2 GB RAM',
      storage: '250 MB disk space',
      cpu: 'SSE2 capable CPU'
    },
    changelog: [
      {
        version: '13.5.3',
        date: '2026-08-08',
        notes: [
          'Updated Firefox ESR backend to latest security patch',
          'Improved Pluggable Transports for high-censorship environments'
        ]
      }
    ],
    tags: ['Privacy', 'Tor', 'Anonymous Browsing', 'Encryption', 'Security'],
    isFeatured: false,
    isTrending: true,
    isEditorChoice: true
  },
  {
    id: 'handbrake-video-transcoder',
    title: 'HandBrake Video Converter',
    slug: 'handbrake-video-converter',
    category: 'multimedia',
    platform: ['Windows', 'macOS', 'Linux'],
    icon: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=150&auto=format&fit=crop&q=80',
    shortDesc: 'Open-source video transcoder for converting video from nearly any format to modern MP4, MKV, and WebM.',
    description: 'HandBrake is a tool for converting video from nearly any format to a selection of modern, widely supported codecs. Compress massive 4K recordings into lightweight mobile-friendly files with zero visible quality loss.',
    version: '1.8.2',
    fileSize: '24.7 MB',
    releaseDate: '2026-05-30',
    updatedDate: '2026-07-18',
    downloadsCount: 840100,
    rating: 4.87,
    reviewsCount: 1910,
    developer: 'The HandBrake Team',
    license: 'Open Source',
    md5Checksum: '55667788990011223344556677889900',
    sha256Checksum: '4455667788990011223344556677889900112233445566778899001122334455',
    virusTotalClean: true,
    downloadUrl: 'https://github.com/HandBrake/HandBrake/releases/download/1.8.2/HandBrake-1.8.2-x86_64-Win_GUI.exe',
    mirrors: [
      { name: 'GitHub Release Mirror (x64)', server: 'GitHub', speed: 'Fast', url: '#' },
      { name: 'Official Web Direct', server: 'HandBrake Hub', speed: 'Fast', url: '#' }
    ],
    screenshots: [
      'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80'
    ],
    features: [
      'Built-in device presets for iPhone, iPad, Android, Roku, PlayStation, and Discord',
      'Hardware accelerated encoding: Intel QSV, NVIDIA NVENC, AMD VCN, Apple VideoToolbox',
      'Supports AV1, H.265 (HEVC), H.264, VP9, and VP8 encoders',
      'Batch queueing and chapter marker creation'
    ],
    systemRequirements: {
      os: 'Windows 10/11 64-bit, macOS 11+, Linux',
      ram: '4 GB RAM',
      storage: '100 MB free space',
      cpu: 'Intel i5 / AMD Ryzen 5 or Apple Silicon M-series'
    },
    changelog: [
      {
        version: '1.8.2',
        date: '2026-07-18',
        notes: [
          'Added 10-bit AV1 hardware encoding preset for Intel Arc GPUs',
          'Fixed subtitle burning alignment issues with certain SRT styles'
        ]
      }
    ],
    tags: ['Video Converter', 'Transcoder', 'AV1', 'MP4', 'Compression'],
    isFeatured: false,
    isTrending: false,
    isEditorChoice: false
  },
  {
    id: 'novalauncher-apk',
    title: 'Nova Launcher Clean APK',
    slug: 'nova-launcher-clean-apk',
    category: 'apps',
    platform: ['Android'],
    icon: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=150&auto=format&fit=crop&q=80',
    shortDesc: 'The premier custom Android home screen replacement with extreme customization and gesture controls.',
    description: 'Nova Launcher replaces your home screen with one you control and can customize. Change icon shapes, animations, grid sizes, app drawer tabs, and widget paddings to craft the ultimate minimal or power-user Android setup.',
    version: '8.1.1',
    fileSize: '14.8 MB',
    releaseDate: '2026-04-12',
    updatedDate: '2026-07-30',
    downloadsCount: 1540000,
    rating: 4.86,
    reviewsCount: 3100,
    developer: 'TeslaCoil Software',
    license: 'Freemium',
    md5Checksum: '66778899001122334455667788990011',
    sha256Checksum: '5566778899001122334455667788990011223344556677889900112233445566',
    virusTotalClean: true,
    downloadUrl: 'https://teslacoilapps.com/apk/NovaLauncher_8.1.1.apk',
    mirrors: [
      { name: 'TeslaCoil Direct Official APK', server: 'Official AWS', speed: 'Fast', url: '#' },
      { name: 'Clean APK Mirror', server: 'Verified Node', speed: 'Fast', url: '#' }
    ],
    screenshots: [
      'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=800&auto=format&fit=crop&q=80'
    ],
    features: [
      'Material You dynamic color theming matching wallpaper palette',
      'Customizable gesture navigation (swipe up/down, double tap, pinch)',
      'Backup & restore layouts seamlessly across new phones',
      'Hide apps and protect sensitive folders with biometric lock'
    ],
    systemRequirements: {
      os: 'Android 8.0 (Oreo) or higher',
      ram: '2 GB RAM',
      storage: '50 MB free storage',
      cpu: 'ARMv7 / ARM64 processor'
    },
    changelog: [
      {
        version: '8.1.1',
        date: '2026-07-30',
        notes: [
          'Material You dynamic icon pack auto-adaptive masking',
          'Improved widget resizing mechanics on foldable screens'
        ]
      }
    ],
    tags: ['Android APK', 'Launcher', 'Customization', 'Theme', 'Productivity'],
    isFeatured: false,
    isTrending: true,
    isEditorChoice: false
  },
  {
    id: 'cpuz-hardware-monitor',
    title: 'CPU-Z Hardware Diagnostic',
    slug: 'cpuz-hardware-diagnostic',
    category: 'software',
    platform: ['Windows', 'Android'],
    icon: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=150&auto=format&fit=crop&q=80',
    shortDesc: 'Instant processor, motherboard, memory, and graphics hardware reporting tool.',
    description: 'CPU-Z gathers detailed information on the main devices of your system including processor name, code name, package, socket, core voltage, internal and external clocks, memory timings, and SPD data.',
    version: '2.10',
    fileSize: '3.4 MB',
    releaseDate: '2026-06-25',
    updatedDate: '2026-08-01',
    downloadsCount: 3100000,
    rating: 4.93,
    reviewsCount: 6150,
    developer: 'CPUID',
    license: 'Free',
    md5Checksum: '77889900112233445566778899001122',
    sha256Checksum: '6677889900112233445566778899001122334455667788990011223344556677',
    virusTotalClean: true,
    downloadUrl: 'https://download.cpuid.com/cpu-z/cpu-z_2.10-en.exe',
    mirrors: [
      { name: 'CPUID Official Setup (x64)', server: 'Official Server', speed: 'Fast', url: '#' },
      { name: 'Portable ZIP Archive (No Install)', server: 'Fast Mirror', speed: 'Fast', url: '#' }
    ],
    screenshots: [
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80'
    ],
    features: [
      'Detailed CPU clock, multiplier, cache levels, and instruction sets',
      'Motherboard chipset, BIOS revision, and PCIe lane monitoring',
      'Dual-channel / Quad-channel DDR5 timing tables and XMP profiles',
      'Built-in single-thread and multi-thread benchmark test'
    ],
    systemRequirements: {
      os: 'Windows XP/7/8/10/11 (32/64-bit)',
      ram: '512 MB RAM',
      storage: '15 MB disk space',
      cpu: 'x86 or x64 processor'
    },
    changelog: [
      {
        version: '2.10',
        date: '2026-08-01',
        notes: [
          'Added detection for upcoming Intel Core Ultra & AMD Zen 5 processors',
          'Enhanced DDR5 8000+ MHz XMP 3.0 SPD decode accuracy'
        ]
      }
    ],
    tags: ['Hardware', 'Diagnostic', 'Benchmark', 'System Info', 'Utility'],
    isFeatured: false,
    isTrending: false,
    isEditorChoice: true
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    downloadId: 'vlc-player-pro',
    author: 'David M.',
    rating: 5,
    title: 'The gold standard for media playback',
    comment: 'Super fast download, clean verified checksum, and works straight out of the box with all my 4K MKV files without any lag.',
    date: '2026-08-05',
    likes: 24
  },
  {
    id: 'rev-2',
    downloadId: 'vlc-player-pro',
    author: 'Elena R.',
    rating: 5,
    title: 'Flawless audio track switching',
    comment: 'I love how lightweight it is. Hardware acceleration works wonderfully on my laptop. Zero bloatware!',
    date: '2026-07-29',
    likes: 18
  },
  {
    id: 'rev-3',
    downloadId: '7zip-ultra-archiver',
    author: 'Marcus K.',
    rating: 5,
    title: 'Unbeatable compression ratio',
    comment: '7-Zip compresses ISOs and archives better than any paid software. AES-256 encryption keeps all my confidential backups secure.',
    date: '2026-08-01',
    likes: 42
  },
  {
    id: 'rev-4',
    downloadId: 'keepassxc-vault',
    author: 'Sarah Lin',
    rating: 5,
    title: 'Completely offline and secure',
    comment: 'Best password manager ever created. The browser integration works seamlessly and I have 100% custody of my own database file.',
    date: '2026-08-03',
    likes: 31
  }
];

/**
 * Category item counts are derived from the catalogue instead of being
 * hard-coded, so the pills can never drift out of sync with the data.
 */
export const CATEGORIES: Category[] = CATEGORY_DEFINITIONS.map(cat => ({
  ...cat,
  itemCount:
    cat.slug === 'all'
      ? DOWNLOADS_DATABASE.length
      : DOWNLOADS_DATABASE.filter(item => item.category === cat.slug).length
}));
