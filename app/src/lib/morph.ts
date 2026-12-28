import { flushSync } from 'react-dom';

/** Let cards glide to their new places after a filter changes, where the browser can. */
export function morph(update: () => void) {
  if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { update(); return; }
  document.startViewTransition(() => flushSync(update));
}

/** Only the first cards are named: the rest are off screen and cost a snapshot each. */
export const morphName = (id: string, index = 0) => (index < 12 ? { viewTransitionName: `card-${id.replace(/[^\w-]/g, '-')}` } : undefined);
