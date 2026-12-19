import { useRef } from 'react';
// eslint-disable-next-line @typescript-eslint/no-unused-vars -- reserved
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, Compass, ChevronDown, Sparkles, Globe, BarChart3, Wrench, Terminal } from 'lucide-react';
import { CharReveal } from '@/components/animations/CharReveal';
import { Magnetic } from '@/components/animations/interactive';
import { ProductMiniCard } from '@/components/products/ProductCard';
import { products } from '@/data/products';
import { usePrefersReducedMotion } from '@/hooks/use-media-query';

const badges = [
  { icon: Globe, label: 'Web Platforms', angle: -28, distance: 1 },
  { icon: BarChart3, label: 'Data & Analytics', angle: 18, distance: 1.15 },
  { icon: Wrench, label: 'Developer Tools', angle: 32, distance: 0.95 },
  { icon: Terminal, label: 'Utilities', angle: -14, distance: 1.2 },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const safeReducedMotion = useReducedMotion() || reducedMotion;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const decorY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  const floatCards = [products[0], products[2], products[3]];

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16"
      aria-label="Introduction"
    >
      {/* Background layers */}
      <div aria-hidden className="absolute inset-0">
        <div className="grid-pattern absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,black,transparent)]" />
        {/* Blue spotlight following scroll */}
        <motion.div
          style={{ y: safeReducedMotion ? 0 : decorY }}
          className="absolute left-1/2 top-[8%] h-[560px] w-[820px] -translate-x-1/2 rounded-full bg-brand-500/12 blur-[120px]"
        />
        <div className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-brand-400/8 blur-[100px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-sky-300/10 blur-[100px]" />
      </div>

      {/* Floating decorative orbs */}
      {!safeReducedMotion && (
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute left-[12%] top-[24%] h-2.5 w-2.5 animate-float-slow rounded-full bg-brand-400/50" />
          <div className="absolute right-[14%] top-[30%] h-2 w-2 animate-float-slower rounded-full bg-sky-400/40" />
          <div className="absolute left-[20%] bottom-[22%] h-1.5 w-1.5 animate-float-slower rounded-full bg-brand-600/40" />
          <div className="absolute right-[22%] bottom-[30%] h-2 w-2 animate-float-slow rounded-full bg-sky-500/30" />
        </div>
      )}

      {/* Floating product preview cards (desktop) */}
      {!safeReducedMotion && (
        <motion.div style={{ y: decorY }} aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
          <div className="absolute left-[4%] top-[30%] animate-float-slow">
            <ProductMiniCard product={floatCards[0]} />
          </div>
          <div className="absolute right-[4%] top-[26%] animate-float-slower" style={{ animationDelay: '-3s' }}>
            <ProductMiniCard product={floatCards[1]} />
          </div>
          <div className="absolute right-[7%] bottom-[18%] animate-float-slow" style={{ animationDelay: '-5s' }}>
            <ProductMiniCard product={floatCards[2]} />
          </div>
          {/* Floating tech badges */}
          {badges.map((badge, i) => {
            const side = i % 2 === 0 ? 'left' : 'right';
            return (
              <div
                key={badge.label}
                className={`absolute ${side === 'left' ? 'left-[6%]' : 'right-[6%]'} bottom-[${18 + i * 6}%]`}
                style={{ [side]: '6%', bottom: `${16 + i * 7}%` }}
              >
                <div
                  className="glass-nav pointer-events-auto flex items-center gap-1.5 rounded-full border border-border/70 px-3 py-1.5 text-[11px] font-medium text-ink-soft shadow-sm"
                >
                  <badge.icon className="h-3.5 w-3.5 text-brand-600" />
                  {badge.label}
                </div>
              </div>
            );
          })}
        </motion.div>
      )}

      {/* Content */}
      <motion.div
        style={{ y: safeReducedMotion ? 0 : contentY, opacity: safeReducedMotion ? 1 : contentOpacity }}
        className="relative z-10 mx-auto max-w-4xl px-6 text-center"
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-[13px] font-medium text-brand-700"
        >
          <Sparkles className="h-3.5 w-3.5" />
          A software studio building focused products
        </motion.div>

        {/* Headline */}
        <h1 className="text-balance text-5xl font-bold tracking-tight text-ink sm:text-6xl lg:text-7xl">
          <CharReveal text="Discover. Explore." delay={0.25} />
          <br />
          <span className="bg-gradient-to-r from-brand-600 via-brand-500 to-sky-500 bg-clip-text text-transparent">
            <CharReveal text="Experience." delay={0.75} />
          </span>
        </h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.25, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg"
        >
          Explore innovative software products, intelligent tools and developer solutions built to
          make technology more accessible.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Magnetic strength={0.3}>
            <Link
              to="/products"
              className="group inline-flex h-12 items-center gap-2 rounded-xl bg-brand-600 px-7 text-[15px] font-semibold text-white shadow-glow transition-all duration-150 hover:bg-brand-700"
            >
              Explore Products
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
            </Link>
          </Magnetic>
          <Magnetic strength={0.3}>
            <Link
              to="/about"
              className="group inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-white/80 px-7 text-[15px] font-semibold text-ink backdrop-blur transition-all duration-150 hover:border-brand-300 hover:text-brand-700"
            >
              <Compass className="h-4 w-4 text-brand-600" />
              Discover Our Work
            </Link>
          </Magnetic>
        </motion.div>

        {/* Trust row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="mt-12 flex items-center justify-center gap-6 text-[13px] text-ink-faint"
        >
          <span>5 products</span>
          <span className="h-1 w-1 rounded-full bg-border" aria-hidden />
          <span>4 categories</span>
          <span className="h-1 w-1 rounded-full bg-border" aria-hidden />
          <span>Built for developers</span>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2"
        aria-hidden
      >
        <div className="flex h-9 w-6 items-start justify-center rounded-full border-2 border-ink-faint/40 p-1.5">
          <div className="h-2 w-1 animate-scroll-hint rounded-full bg-brand-600" />
        </div>
        <ChevronDown className="mx-auto mt-1 h-3.5 w-3.5 text-ink-faint/60" />
      </motion.div>
    </section>
  );
}
