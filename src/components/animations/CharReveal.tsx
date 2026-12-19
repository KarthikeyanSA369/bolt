import { motion } from 'framer-motion';
import { easeOut } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CharRevealProps {
  text: string;
  className?: string;
  /** Seconds before the reveal starts. */
  delay?: number;
  /** Render each word on its own line wrapper (helps responsive wrapping). */
  splitByWord?: boolean;
}

/**
 * Character-by-character reveal for headings. Words are wrapped in
 * inline-block spans so text wraps naturally at word boundaries.
 */
export function CharReveal({ text, className, delay = 0, splitByWord = false }: CharRevealProps) {
  const words = text.split(' ');
  let charIndex = 0;

  return (
    <span className={cn('inline', className)} aria-label={text} role="text">
      {words.map((word, wordIdx) => (
        <span key={wordIdx} className="inline-block whitespace-nowrap">
          {word.split('').map((char, i) => {
            const d = delay + charIndex * 0.03;
            charIndex += 1;
            return (
              <motion.span
                key={i}
                className="inline-block will-change-transform"
                initial={{ opacity: 0, y: '0.6em', rotateX: -60 }}
                animate={{ opacity: 1, y: '0em', rotateX: 0 }}
                transition={{ duration: 0.5, ease: easeOut, delay: d }}
                aria-hidden="true"
              >
                {char}
              </motion.span>
            );
          })}
          {wordIdx < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
      {splitByWord && null}
    </span>
  );
}
