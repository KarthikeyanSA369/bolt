import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X, Hexagon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Magnetic } from '@/components/animations/interactive';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/categories', label: 'Categories' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          className={cn(
            'mt-3 flex h-14 items-center justify-between rounded-2xl border px-4 transition-all duration-300 sm:px-5',
            'glass-nav border-border/70 shadow-nav',
          )}
          aria-label="Main navigation"
        >
          {/* Brand */}
          <Link to="/" className="group flex items-center gap-2.5" aria-label="Nexus Studio home">
            <span className="relative flex h-8 w-8 items-center justify-center">
              <Hexagon
                className="h-8 w-8 text-brand-600 transition-transform duration-300 group-hover:rotate-90"
                strokeWidth={1.6}
                fill="rgba(37,99,235,0.08)"
              />
              <span className="absolute text-[13px] font-extrabold text-brand-700">N</span>
            </span>
            <span className="text-[15px] font-bold tracking-tight text-ink">Nexus Studio</span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <li key={link.to} className="relative">
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    cn(
                      'relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150',
                      isActive ? 'text-brand-700' : 'text-ink-soft hover:text-ink',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-indicator"
                          className="absolute inset-x-2.5 -bottom-[3px] h-[2.5px] rounded-full bg-brand-600"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-soft transition-colors duration-150 hover:bg-muted hover:text-ink"
              aria-label="Search"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>
            <Magnetic strength={0.25} className="hidden md:block">
              <Link
                to="/products"
                className="inline-flex h-9 items-center rounded-lg bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-brand-700 hover:shadow-glow"
              >
                Explore
              </Link>
            </Magnetic>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-muted hover:text-ink md:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Search peek (visual; real search lands with catalogue) */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="glass-nav mt-2 hidden items-center rounded-xl border border-border/70 px-4 py-3 shadow-nav md:flex"
            >
              <Search className="mr-3 h-4 w-4 text-ink-faint" />
              <input
                type="search"
                placeholder="Search products…"
                className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-faint"
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setSearchOpen(false);
                }}
              />
              <kbd className="rounded border border-border px-1.5 py-0.5 text-[10px] text-ink-faint">Esc</kbd>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="mx-4 mt-2 md:hidden"
          >
            <ul className="glass-nav overflow-hidden rounded-2xl border border-border/70 p-2 shadow-nav">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.2 }}
                >
                  <NavLink
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'block rounded-xl px-4 py-2.5 text-[15px] font-medium transition-colors',
                        isActive ? 'bg-brand-50 text-brand-700' : 'text-ink-soft hover:bg-muted',
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.li>
              ))}
              <li className="p-2">
                <Link
                  to="/products"
                  onClick={() => setOpen(false)}
                  className="block rounded-xl bg-brand-600 px-4 py-2.5 text-center text-[15px] font-semibold text-white"
                >
                  Explore Products
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.header>
  );
}
