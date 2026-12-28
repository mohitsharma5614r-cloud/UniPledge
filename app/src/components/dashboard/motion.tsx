import { useEffect, useRef, type PointerEvent, type ReactNode } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';

/** Rises into place the first time it is scrolled to. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}

/** Leans toward the cursor and lets a soft light follow it. Mouse only. */
export function Tilt({ children, className = '', lean = 5 }: { children: ReactNode; className?: string; lean?: number }) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  function move(event: PointerEvent) {
    if (reduced || event.pointerType !== 'mouse') return;
    const box = root.current!.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width, y = (event.clientY - box.top) / box.height;
    const { style } = root.current!;
    style.setProperty('--lx', `${x * 100}%`);
    style.setProperty('--ly', `${y * 100}%`);
    style.setProperty('--ry', `${(x - 0.5) * lean * 2}deg`);
    style.setProperty('--rx', `${(0.5 - y) * lean * 2}deg`);
  }
  function rest() {
    root.current!.style.setProperty('--rx', '0deg');
    root.current!.style.setProperty('--ry', '0deg');
  }
  return <div ref={root} className={`tilt ${className}`} onPointerMove={move} onPointerLeave={rest}>{children}</div>;
}

export function CountUp({ value }: { value: number }) {
  const root = useRef<HTMLSpanElement>(null);
  const seen = useInView(root, { once: true });
  const reduced = useReducedMotion();
  useEffect(() => {
    const node = root.current;
    if (!node || !seen || reduced) return;
    const count = animate(0, value, { duration: 1.1, ease: 'easeOut', onUpdate: (n) => { node.textContent = String(Math.round(n)); } });
    return () => count.stop();
  }, [seen, reduced, value]);
  return <span ref={root}>{value}</span>;
}
