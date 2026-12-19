import { motion } from 'framer-motion';
import { easeOut } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export const sectionReveal = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOut, delay: i * 0.08 },
  }),
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Index used for stagger delay when inside a staggered list. */
  index?: number;
  /** Blur-to-sharp variant. */
  blur?: boolean;
  as?: 'div' | 'section' | 'span';
}

export function Reveal({ children, className, index = 0, blur = false }: RevealProps) {
  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y: 28, filter: blur ? 'blur(8px)' : 'blur(0px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: easeOut, delay: index * 0.08 }}
    >
      {children}
    </motion.div>
  );
}
