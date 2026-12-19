import type { Product } from '@/types/product';

/**
 * DEMONSTRATION DATA
 * Versions, release dates and downloads below are placeholders so the UI can be
 * reviewed. No real build files or demo URLs exist yet — download buttons render
 * as "Coming Soon" and live-demo links stay disabled until real assets land.
 */

export const products: Product[] = [
  {
    id: '01',
    slug: 'batchwave',
    name: 'BatchWave',
    type: 'Alumni Networking Platform',
    description:
      'A modern alumni networking and management platform designed to connect alumni, students, institutions and placement teams.',
    longDescription:
      'BatchWave brings alumni, current students, institutions and placement teams into a single connected workspace — with directories, mentorship matching, event management and placement coordination built in.',
    category: 'web-platforms',
    monogram: 'BW',
    tint: '#2563EB',
    screenshots: [],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    status: 'active',
    version: '2.1.0',
    releaseDate: '2026-11-18',
    downloads: [],
    releases: [
      {
        version: '2.1.0',
        date: '2026-11-18',
        title: 'Mentorship matching',
        notes: ['Mentor–mentee matching engine', 'Improved alumni directory filters'],
      },
      {
        version: '2.0.0',
        date: '2026-08-04',
        title: 'Placement workspace',
        notes: ['Placement team dashboard', 'Institution analytics overview'],
      },
    ],
    features: [
      { title: 'Alumni directory', description: 'Searchable profiles with roles, batches and expertise.' },
      { title: 'Mentorship matching', description: 'Connect students with alumni mentors automatically.' },
      { title: 'Event management', description: 'Reunions, meetups and webinars with RSVPs.' },
      { title: 'Placement coordination', description: 'Shared workspace for placement teams and alumni.' },
    ],
  },
  {
    id: '02',
    slug: 'quickbrowse',
    name: 'QuickBrowse',
    type: 'Browser Application',
    description:
      'A modern browser-focused application designed to provide a convenient web browsing experience.',
    longDescription:
      'QuickBrowse is a lightweight browser application focused on a fast, convenient everyday web experience with a clean interface and sensible defaults.',
    category: 'web-platforms',
    monogram: 'QB',
    tint: '#0EA5E9',
    screenshots: [],
    technologies: ['Electron', 'Chromium', 'JavaScript'],
    status: 'beta',
    version: '0.9.2',
    releaseDate: '2026-10-07',
    downloads: [],
    releases: [
      {
        version: '0.9.2',
        date: '2026-10-07',
        title: 'Tab performance pass',
        notes: ['Faster tab switching', 'Reduced memory footprint'],
      },
      {
        version: '0.9.0',
        date: '2026-06-21',
        title: 'First public beta',
        notes: ['Initial beta release', 'Core browsing experience'],
      },
    ],
    features: [
      { title: 'Clean interface', description: 'A distraction-free browsing surface with quick tab controls.' },
      { title: 'Fast startup', description: 'Opens instantly and stays light on system resources.' },
      { title: 'Cross-platform', description: 'Runs on Windows, macOS and Linux desktops.' },
    ],
  },
  {
    id: '03',
    slug: 'cleanify',
    name: 'Cleanify',
    type: 'Dataset Cleaning Platform',
    description:
      'A data preprocessing and dataset cleaning platform designed to simplify data preparation workflows.',
    longDescription:
      'Cleanify simplifies the tedious part of data work: upload a dataset, profile it, fix missing values and duplicates, transform columns and export a clean result — all in the browser.',
    category: 'data-analytics',
    monogram: 'CL',
    tint: '#16A34A',
    screenshots: [],
    technologies: ['React', 'Python', 'FastAPI', 'Pandas'],
    status: 'active',
    version: '1.4.3',
    releaseDate: '2026-12-02',
    downloads: [],
    releases: [
      {
        version: '1.4.3',
        date: '2026-12-02',
        title: 'Export options',
        notes: ['CSV and Parquet export', 'Cleaning pipeline presets'],
      },
      {
        version: '1.4.0',
        date: '2026-09-15',
        title: 'Duplicate detection',
        notes: ['Fuzzy duplicate matching', 'Column-level profiling'],
      },
    ],
    features: [
      { title: 'Dataset upload', description: 'Bring in CSV or spreadsheet data in seconds.' },
      { title: 'Missing-value handling', description: 'Fill, drop or impute gaps with a couple of clicks.' },
      { title: 'Duplicate detection', description: 'Exact and fuzzy matching across rows.' },
      { title: 'Data transformation', description: 'Rename, cast, split and combine columns visually.' },
      { title: 'Export', description: 'Download cleaned datasets in your preferred format.' },
    ],
  },
  {
    id: '04',
    slug: 'quicklaunch',
    name: 'QuickLaunch',
    type: 'Developer Productivity Tool',
    description:
      'A developer-focused utility designed to streamline project launch and development workflows.',
    longDescription:
      'QuickLaunch keeps project launching to a single action: saved run configurations, one-key environment boot-up and quick access to the tools each project needs.',
    category: 'developer-tools',
    monogram: 'QL',
    tint: '#F59E0B',
    screenshots: [],
    technologies: ['Python', 'Tkinter'],
    status: 'active',
    version: '3.0.1',
    releaseDate: '2026-11-29',
    downloads: [],
    releases: [
      {
        version: '3.0.1',
        date: '2026-11-29',
        title: 'Stability fixes',
        notes: ['Fixed config reload edge case', 'Faster startup on Windows'],
      },
      {
        version: '3.0.0',
        date: '2026-07-30',
        title: 'Saved configurations',
        notes: ['Per-project launch profiles', 'Command chaining'],
      },
    ],
    features: [
      { title: 'Saved run profiles', description: 'Store per-project launch commands and environments.' },
      { title: 'One-key launch', description: 'Start your whole stack with a single shortcut.' },
      { title: 'Works offline', description: 'A local desktop utility with no account required.' },
    ],
  },
  {
    id: '05',
    slug: 'terminal-board',
    name: 'Terminal Board',
    type: 'Terminal & Developer Productivity Utility',
    description: 'A terminal-related developer utility.',
    longDescription:
      'Terminal Board pairs a lightweight terminal with a persistent command board, so frequently used commands are always one click away.',
    category: 'developer-utilities',
    monogram: 'TB',
    tint: '#111827',
    screenshots: [],
    technologies: ['Java', 'JavaFX'],
    status: 'development',
    version: '0.4.0',
    releaseDate: '2026-10-25',
    downloads: [],
    releases: [
      {
        version: '0.4.0',
        date: '2026-10-25',
        title: 'Command board',
        notes: ['Pinned commands board', 'Per-project command history'],
      },
      {
        version: '0.3.0',
        date: '2026-08-12',
        title: 'Early prototype',
        notes: ['Embedded terminal view', 'Basic theming'],
      },
    ],
    features: [
      { title: 'Command board', description: 'Pin the commands you run all day long.' },
      { title: 'Project history', description: 'Per-project command history that stays put.' },
      { title: 'Lightweight', description: 'A small Java utility, quick to launch.' },
    ],
  },
];

export const getProductBySlug = (slug: string): Product | undefined =>
  products.find((p) => p.slug === slug);

export const featuredProducts = products.slice(0, 3);
