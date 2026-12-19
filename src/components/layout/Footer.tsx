import { Link } from 'react-router-dom';
import { Hexagon, Mail, MapPin, Github, Twitter, Linkedin } from 'lucide-react';
import { categories } from '@/data/categories';

const productLinks = [
  { to: '/products/batchwave', label: 'BatchWave' },
  { to: '/products/quickbrowse', label: 'QuickBrowse' },
  { to: '/products/cleanify', label: 'Cleanify' },
  { to: '/products/quicklaunch', label: 'QuickLaunch' },
  { to: '/products/terminal-board', label: 'Terminal Board' },
];

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/categories', label: 'Categories' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <span className="relative flex h-8 w-8 items-center justify-center">
                <Hexagon className="h-8 w-8 text-brand-600" strokeWidth={1.6} fill="rgba(37,99,235,0.08)" />
                <span className="absolute text-[13px] font-extrabold text-brand-700">N</span>
              </span>
              <span className="text-[15px] font-bold tracking-tight text-ink">Nexus Studio</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">
              Independent software studio building focused products for the web, data and
              developers.
            </p>
            <div className="mt-4 flex gap-2">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-ink-faint transition-colors duration-150 hover:border-brand-300 hover:text-brand-600"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <h3 className="text-sm font-semibold text-ink">Navigate</h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-ink-soft transition-colors hover:text-brand-600">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Products */}
          <div>
            <h3 className="text-sm font-semibold text-ink">Products</h3>
            <ul className="mt-4 space-y-2.5">
              {productLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-ink-soft transition-colors hover:text-brand-600">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories + contact */}
          <div>
            <h3 className="text-sm font-semibold text-ink">Categories</h3>
            <ul className="mt-4 space-y-2.5">
              {categories.map((c) => (
                <li key={c.id} className="text-sm text-ink-soft">
                  {c.name}
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-2 text-sm text-ink-soft">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-ink-faint" />
                hello@nexusstudio.example
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-ink-faint" />
                Remote-first studio
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 sm:flex-row">
          <p className="text-[13px] text-ink-faint">
            © {new Date().getFullYear()} Nexus Studio. All rights reserved.
          </p>
          <p className="text-[13px] text-ink-faint">Product showcase — demonstration data in use</p>
        </div>
      </div>
    </footer>
  );
}
