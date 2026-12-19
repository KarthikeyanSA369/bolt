import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Globe, BarChart3, Wrench, Terminal, ExternalLink } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Product } from '@/types/product';
import { getCategoryName } from '@/data/categories';
import { Magnetic, TiltCard } from '@/components/animations/interactive';
import { cn } from '@/lib/utils';

const categoryIcons: Record<string, LucideIcon> = {
  'web-platforms': Globe,
  'data-analytics': BarChart3,
  'developer-tools': Wrench,
  'developer-utilities': Terminal,
};

const statusStyles: Record<Product['status'], { label: string; className: string }> = {
  active: { label: 'Active', className: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  beta: { label: 'Beta', className: 'bg-amber-50 text-amber-700 border-amber-200' },
  development: { label: 'In Development', className: 'bg-brand-50 text-brand-700 border-brand-200' },
  'coming-soon': { label: 'Coming Soon', className: 'bg-gray-100 text-gray-600 border-gray-200' },
};

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const shineX = useSpring(useTransform(mx, [0, 1], ['20%', '80%']), { stiffness: 180, damping: 22 });
  const shineY = useSpring(useTransform(my, [0, 1], ['20%', '80%']), { stiffness: 180, damping: 22 });
  const CategoryIcon = categoryIcons[product.category];
  const status = statusStyles[product.status];

  const onMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
    >
      <TiltCard maxTilt={6} className="h-full rounded-2xl">
        <div
          ref={ref}
          onMouseMove={onMouseMove}
          className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
        >
          {/* Cursor shine */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: useTransform(
                [shineX, shineY],
                ([x, y]) =>
                  `radial-gradient(420px circle at ${x} ${y}, rgba(37,99,235,0.07), transparent 60%)`,
              ),
            }}
          />

          {/* Header */}
          <div className="mb-5 flex items-start justify-between">
            <motion.div
              className="flex h-12 w-12 items-center justify-center rounded-xl text-[15px] font-bold text-white shadow-sm"
              style={{ backgroundColor: product.tint }}
              whileHover={{ rotate: -6, scale: 1.06 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            >
              {product.monogram}
            </motion.div>
            <span
              className={cn(
                'rounded-full border px-2.5 py-1 text-[11px] font-semibold',
                status.className,
              )}
            >
              {status.label}
            </span>
          </div>

          {/* Body */}
          <div className="flex-1">
            <div className="mb-1 flex items-center gap-1.5 text-xs font-medium text-brand-600">
              {CategoryIcon && <CategoryIcon className="h-3.5 w-3.5" />}
              {getCategoryName(product.category)}
            </div>
            <h3 className="text-lg font-semibold text-ink">{product.name}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-soft line-clamp-3">
              {product.description}
            </p>
          </div>

          {/* Tech badges */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {product.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[11px] font-medium text-ink-soft transition-colors duration-200 group-hover:border-brand-200 group-hover:bg-brand-50 group-hover:text-brand-700"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
            <span className="text-xs font-medium text-ink-faint">v{product.version}</span>
            <div className="flex items-center gap-2">
              <Magnetic strength={0.2}>
                <Link
                  to={`/products/${product.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-brand-700 transition-colors duration-150 hover:bg-brand-50"
                >
                  View Details
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </Magnetic>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

interface ProductMiniCardProps {
  product: Product;
}

/** Compact preview card used as floating hero decoration. */
export function ProductMiniCard({ product }: ProductMiniCardProps) {
  return (
    <Link
      to={`/products/${product.slug}`}
      className="glass-nav pointer-events-auto flex w-44 items-center gap-3 rounded-xl border border-border/80 p-3 shadow-card transition-shadow duration-300 hover:shadow-card-hover"
    >
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[12px] font-bold text-white"
        style={{ backgroundColor: product.tint }}
      >
        {product.monogram}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-[13px] font-semibold text-ink">{product.name}</span>
        <span className="block truncate text-[11px] text-ink-faint">{product.type}</span>
      </span>
      <ExternalLink className="ml-auto h-3.5 w-3.5 shrink-0 text-ink-faint" />
    </Link>
  );
}
