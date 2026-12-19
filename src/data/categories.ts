import type { Category, ProductCategory } from '@/types/product';

export const categories: Category[] = [
  {
    id: 'web-platforms',
    name: 'Web Platforms',
    description: 'Full products that live on the web, from networks to browsers.',
  },
  {
    id: 'data-analytics',
    name: 'Data & Analytics',
    description: 'Tools that prepare, clean and make sense of data.',
  },
  {
    id: 'developer-tools',
    name: 'Developer Tools',
    description: 'Utilities that speed up everyday development workflows.',
  },
  {
    id: 'developer-utilities',
    name: 'Developer Utilities',
    description: 'Small, focused helpers for the terminal and desktop.',
  },
];

export const getCategoryName = (id: ProductCategory): string =>
  categories.find((c) => c.id === id)?.name ?? id;

export const getCategoryDescription = (id: ProductCategory): string =>
  categories.find((c) => c.id === id)?.description ?? '';
