"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True while the element is on screen; used to rest animations that nobody can see. */
export function useInView<T extends Element>(ref: RefObject<T | null>, threshold = 0.2) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref, threshold]);
  return inView;
}

/** Calls back on an interval while active and the visitor has not asked for reduced motion. */
export function useTicker(callback: () => void, ms: number, active: boolean) {
  const saved = useRef(callback);
  useEffect(() => { saved.current = callback; });
  useEffect(() => {
    if (!active || reducedMotion()) return;
    const id = setInterval(() => saved.current(), ms);
    return () => clearInterval(id);
  }, [ms, active]);
}

/**
 * Native scroll-snap carousel: swipe and keyboard scrolling come free, and the
 * ticker only nudges it along while it is visible and not being used.
 */
export function useCarousel(count: number, { align = "start", interval = 3500 }: { align?: "start" | "center"; interval?: number } = {}) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const inView = useInView(track, 0.3);

  const offset = useCallback((i: number) => {
    const el = track.current!, slide = el.children[i] as HTMLElement;
    const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
    return align === "center" ? slide.offsetLeft - (el.clientWidth - slide.offsetWidth) / 2 : slide.offsetLeft - pad;
  }, [align]);

  const go = useCallback((i: number) => {
    const next = (i + count) % count;
    track.current?.scrollTo({ left: offset(next), behavior: reducedMotion() ? "auto" : "smooth" });
    setActive(next);
  }, [count, offset]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout>;
    const settle = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
        let best = 0;
        for (let i = 1; i < count; i++) if (Math.abs(offset(i) - el.scrollLeft) < Math.abs(offset(best) - el.scrollLeft)) best = i;
        // Trailing start-aligned slides can never reach the edge, so keep the one that was asked for.
        setActive((current) => (atEnd && current > best ? current : best));
      }, 120);
    };
    el.addEventListener("scroll", settle, { passive: true });
    return () => { clearTimeout(timer); el.removeEventListener("scroll", settle); };
  }, [count, offset]);

  useTicker(() => {
    const el = track.current!;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    go(atEnd && align === "start" ? 0 : active + 1);
  }, interval, inView && !paused);

  const hold = {
    onMouseEnter: () => setPaused(true), onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true), onBlur: () => setPaused(false),
    onTouchStart: () => setPaused(true),
  };
  return { track, active, go, hold };
}
