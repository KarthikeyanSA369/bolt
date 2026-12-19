import { motion } from 'framer-motion';
import { Home } from 'lucide-react';

interface HomeProps {
  title?: string;
  subtitle?: string;
}

/** Simple centered placeholder page used until each section is built in later phases. */
export function PlaceholderPage({ title, subtitle }: HomeProps) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-6 pt-28 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="max-w-md rounded-2xl border border-border bg-card p-10 text-center shadow-card"
      >
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50">
          <Home className="h-5 w-5 text-brand-600" />
        </div>
        <h2 className="text-xl font-semibold text-ink">{title ?? 'Coming in the next phase'}</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          {subtitle ?? 'This section is planned for a later phase of the build.'}
        </p>
      </motion.div>
    </div>
  );
}
