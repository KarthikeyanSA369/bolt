export type ProductCategory = 'web-platforms' | 'data-analytics' | 'developer-tools' | 'developer-utilities';

export type ProductStatus = 'active' | 'beta' | 'development' | 'coming-soon';

export interface Category {
  id: ProductCategory;
  name: string;
  description: string;
}

export interface Technology {
  name: string;
  /** Lucide icon component name resolved by the UI layer; keep small and factual. */
  icon?: string;
}

export interface Release {
  version: string;
  date: string;
  title: string;
  notes: string[];
}

export interface DownloadOption {
  platform: 'Windows' | 'Android' | 'Python' | 'Java' | 'Source';
  format: string;
  /** R2 object key once real builds exist. Empty means no real build is available yet. */
  objectKey?: string;
  sizeMb?: number;
  /** Demonstration data only — no real build is linked. */
  demo: true;
}

export interface Feature {
  title: string;
  description: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  type: string;
  description: string;
  longDescription: string;
  category: ProductCategory;
  /** Kept as a short monogram + tint for now; real logos can replace this later. */
  monogram: string;
  tint: string;
  screenshots: { src: string; alt: string }[];
  technologies: string[];
  status: ProductStatus;
  version: string;
  releaseDate: string;
  liveDemoUrl?: string;
  downloads: DownloadOption[];
  releases: Release[];
  features: Feature[];
}
