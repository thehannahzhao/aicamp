import { createContext, useContext, useEffect, useState } from 'react';
import { MotionConfig, useReducedMotion, type Transition, type Variants } from 'framer-motion';

/**
 * Reduced motion.
 *
 * Motion is reduced when EITHER the OS/browser setting "reduce motion" is on,
 * OR the presenter toggles it with the M key / `?motion=off` in the URL.
 * When reduced: no movement, no drawing, no looping ambience — content appears
 * with short opacity fades only.
 */

const ReducedCtx = createContext<{ reduced: boolean; forced: boolean; toggle: () => void }>({
  reduced: false,
  forced: false,
  toggle: () => {},
});

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const system = useReducedMotion() ?? false;
  const [forced, setForced] = useState(() => {
    if (new URLSearchParams(window.location.hash.split('?')[1] ?? '').get('motion') === 'off') return true;
    return localStorage.getItem('aicamp-reduce-motion') === '1';
  });
  useEffect(() => {
    localStorage.setItem('aicamp-reduce-motion', forced ? '1' : '0');
  }, [forced]);

  const reduced = system || forced;
  return (
    <ReducedCtx.Provider value={{ reduced, forced, toggle: () => setForced(f => !f) }}>
      <MotionConfig reducedMotion={reduced ? 'always' : 'never'}>{children}</MotionConfig>
    </ReducedCtx.Provider>
  );
}

export function useReduced() {
  return useContext(ReducedCtx);
}

/** Calm, decisive easing — fast start, long soft landing. */
export const EASE = [0.16, 1, 0.3, 1] as const;

/** Rise-and-fade used for most text. Pass a delay in seconds. */
export function rise(reduced: boolean, delay = 0, distance = 24): {
  initial: Record<string, number>;
  animate: Record<string, number>;
  transition: Transition;
} {
  if (reduced) {
    return { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.25, delay: delay * 0.3 } };
  }
  return {
    initial: { opacity: 0, y: distance },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE, delay },
  };
}

export function staggerParent(reduced: boolean, stagger = 0.08, delay = 0): Variants {
  return {
    hidden: {},
    show: { transition: { staggerChildren: reduced ? 0 : stagger, delayChildren: reduced ? 0 : delay } },
  };
}

export function staggerChild(reduced: boolean, distance = 16): Variants {
  return reduced
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.25 } } }
    : {
        hidden: { opacity: 0, y: distance },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
      };
}
