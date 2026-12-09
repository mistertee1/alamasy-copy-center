import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface RevealProps {
  children: React.ReactNode;
  /** Stagger delay in seconds */
  delay?: number;
  className?: string;
  /** Render immediately on mount (hero) instead of when scrolled into view */
  immediate?: boolean;
}

/**
 * Tasteful fade-and-rise entrance wrapper. Respects prefers-reduced-motion
 * (also covered globally in index.css) and animates only once.
 */
export const Reveal: React.FC<RevealProps> = ({ children, delay = 0, className, immediate = false }) => {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const shared = {
    initial: { opacity: 0, y: 24 },
    transition: { duration: 0.55, delay, ease: 'easeOut' as const },
  };

  return immediate ? (
    <motion.div className={className} {...shared} animate={{ opacity: 1, y: 0 }}>
      {children}
    </motion.div>
  ) : (
    <motion.div
      className={className}
      {...shared}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
    >
      {children}
    </motion.div>
  );
};
