/**
 * Central motion system.
 *
 *  - <html data-motion="on|off"> is the single switch every CSS animation keys off.
 *    It is set before first paint by the inline script in index.html and
 *    honours prefers-reduced-motion; the "Zapaľovanie" switch overrides it.
 *  - [data-reveal] elements become [data-reveal='in'] once, when they enter the viewport.
 *  - [data-live] elements are [data-live='on'] only while visible, so ambient loops
 *    are paused off-screen.
 *  - useScrollProgress publishes scroll position as the CSS variable --p
 *    (and data-done="true" past an optional threshold).
 *
 * Without IntersectionObserver (prerender, tests, old browsers) every hook is a
 * no-op and the stylesheet falls back to the finished, static state.
 */
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'aes-motion';
const supported = () => typeof window !== 'undefined' && 'IntersectionObserver' in window;
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export const MotionContext = createContext({ on: false, toggle: () => {} });
export const useMotion = () => useContext(MotionContext);

export const useMotionState = () => {
  // Starts false so that the first client render matches the prerendered HTML.
  const [on, setOn] = useState(false);

  useEffect(() => {
    setOn(document.documentElement.dataset.motion === 'on');
  }, []);

  const toggle = useCallback(() => {
    const next = document.documentElement.dataset.motion !== 'on';
    document.documentElement.dataset.motion = next ? 'on' : 'off';
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off');
    } catch { /* private mode: the choice lasts for this visit only */ }
    setOn(next);
  }, []);

  return { on, toggle };
};

/** One observer pair for the whole page. */
export const usePageObservers = () => {
  useEffect(() => {
    if (!supported()) return;

    const reveal = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.dataset.reveal = 'in';
          reveal.unobserve(target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px' });

    const live = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        target.dataset.live = isIntersecting ? 'on' : '';
      });
    }, { rootMargin: '80px' });

    document.querySelectorAll('[data-reveal]').forEach((node) => reveal.observe(node));
    document.querySelectorAll('[data-live]').forEach((node) => live.observe(node));

    const onVisibility = () => document.documentElement.classList.toggle('is-hidden', document.hidden);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      reveal.disconnect();
      live.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);
};

/* ---- scroll ticker: one listener, one rAF, any number of subscribers ---- */
const subscribers = new Set();
let frame = 0;

const flush = () => {
  frame = 0;
  subscribers.forEach((callback) => callback());
};
const schedule = () => {
  if (!frame) frame = window.requestAnimationFrame(flush);
};

export const onScrollFrame = (callback) => {
  if (!subscribers.size) {
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
  }
  subscribers.add(callback);
  schedule();

  return () => {
    subscribers.delete(callback);
    if (!subscribers.size) {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    }
  };
};

const PROGRESS = {
  /** 0 when the element enters at the bottom, 1 once its middle passes 45 % of the viewport. */
  enter: ({ top, height }, vh) => (vh * 0.95 - top) / (vh * 0.5 + height * 0.5),
  /** 0 → 1 while a sticky child is pinned. */
  pin: ({ top, height }, vh) => -top / Math.max(1, height - vh),
  /** 0 → 1 over the element's full trip through the viewport. */
  pass: ({ top, height }, vh) => (vh - top) / (vh + height)
};

export const useScrollProgress = (mode = 'enter', { doneAt } = {}) => {
  const ref = useRef(null);
  const { on } = useMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !supported()) return;
    if (!on) {
      node.style.removeProperty('--p');
      return;
    }
    let last = -1;
    return onScrollFrame(() => {
      const value = Math.round(clamp(PROGRESS[mode](node.getBoundingClientRect(), window.innerHeight)) * 1000) / 1000;
      if (value !== last) {
        last = value;
        node.style.setProperty('--p', value);
        if (doneAt) node.dataset.done = value >= doneAt;
      }
    });
  }, [mode, on]);

  return ref;
};

/**
 * A value that drifts by itself (so a demo looks alive) until the visitor takes over.
 * Returns [value, take] where take(next) stops the drift for good.
 */
export const useDrift = (compute, initial, running) => {
  const [value, setValue] = useState(initial);
  const [taken, setTaken] = useState(false);
  const { on } = useMotion();

  useEffect(() => {
    if (!running || taken || !on || !supported()) return;
    let id;
    let start;
    let previous = 0;
    const step = (now) => {
      start = start ?? now;
      if (now - previous > 32) {
        previous = now;
        setValue(compute((now - start) / 1000));
      }
      id = window.requestAnimationFrame(step);
    };
    id = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(id);
  }, [running, taken, on]);

  const take = useCallback((next) => {
    setTaken(true);
    setValue(next);
  }, []);

  return [value, take];
};

/** Pulls an element a few pixels towards a fine pointer. */
export const useMagnetic = () => {
  const ref = useRef(null);
  const { on } = useMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !on || !window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return;
    const move = (event) => {
      const box = node.getBoundingClientRect();
      node.style.setProperty('--mx', `${(event.clientX - box.left - box.width / 2) * 0.14}px`);
      node.style.setProperty('--my', `${(event.clientY - box.top - box.height / 2) * 0.22}px`);
    };
    const leave = () => {
      node.style.removeProperty('--mx');
      node.style.removeProperty('--my');
    };
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerleave', leave);
    return () => {
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerleave', leave);
      leave();
    };
  }, [on]);

  return ref;
};
