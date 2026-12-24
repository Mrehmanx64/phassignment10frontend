'use client';
import { useEffect, useState } from 'react';
import { animate, motion, MotionConfig, useReducedMotion } from 'framer-motion';

export const Motion = ({ children }: { children: React.ReactNode }) => <MotionConfig reducedMotion="user">{children}</MotionConfig>;

// fades content up the first time it scrolls into view
export const Reveal = ({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) =>
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.45, delay }}>{children}</motion.div>;

export function CountUp({ value }: { value: number }) {
  const reduced = useReducedMotion(), [shown, setShown] = useState(0);
  useEffect(() => {
    if (reduced) { setShown(value); return; }
    const run = animate(0, value, { duration: 0.8, onUpdate: (n) => setShown(Math.round(n)) });
    return () => run.stop();
  }, [value, reduced]);
  return <>{shown}</>;
}
