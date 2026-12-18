"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { reducedMotion } from "@/lib/hooks";

// Outer pages first, so inner pages paint on top of them. Angles are degrees away from lying flat:
// nearly edge-on while the book is shut, fanned out once open. `tall` varies the page heights a little.
const pages = [
  { shut: 86.5, open: 60, tall: 1.05, delay: 0, opacity: 0.8 },
  { shut: 87.6, open: 70, tall: 1.1, delay: 0.08, opacity: 0.5 },
  { shut: 88.4, open: 73.5, tall: 0.93, delay: 0.16, opacity: 0.92 },
  { shut: 89.5, open: 88.3, tall: 0.93, delay: 0.3, opacity: 0.9 },
];

/** Decorative book whose pages open as the section scrolls into view. Stays open for reduced motion and without JavaScript. */
export function BookPages() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el || reducedMotion()) return;
    let frame = 0, visible = false;

    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect(), card = el.parentElement!.getBoundingClientRect();
      // Shut until a third of the artwork is on screen, fully open once its card sits just above the middle of the screen.
      const start = innerHeight - box.height * 0.35;
      const end = Math.min(start - 160, box.top - card.top + innerHeight * 0.42 - card.height / 2);
      const travelled = (start - box.top) / (start - end);
      const opening = 0.5 - Math.cos(Math.PI * Math.min(1, Math.max(0, travelled))) / 2;
      // Past fully open the pages keep easing apart a little, so the motion never stops dead mid-scroll.
      const drift = 0.1 * Math.min(1, Math.max(0, travelled - 1));
      el.style.setProperty("--open", (opening + drift).toFixed(3));
    };
    const request = () => { if (visible && !frame) frame = requestAnimationFrame(update); };
    const watcher = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { rootMargin: "120px 0px" });

    watcher.observe(el);
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", request);
    return () => {
      watcher.disconnect();
      removeEventListener("scroll", request);
      removeEventListener("resize", request);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={stage} className="book" aria-hidden="true">
      <i className="book-glow" />
      {(["left", "right"] as const).map((side) => pages.map((page, i) => (
        <i key={side + i} className={`book-page ${side}`} style={{ "--shut": page.shut, "--opened": page.open, "--tall": page.tall, "--delay": page.delay, opacity: page.opacity } as CSSProperties} />
      )))}
      <i className="book-floor" />
    </div>
  );
}
