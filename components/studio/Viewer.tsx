"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { reducedMotion } from "@/lib/hooks";
import { clip, COLLECTIONS, FORMATS, full, INDUSTRIES, isVideo, minutes, thumb, VIDEO_TYPES, VIDEOS, WORKS, type Item, type Video, type Work } from "./data";

type Open = { list: Item[]; index: number };
const EVENT = "vzty:studio-view";
export const openViewer = (list: Item[], item: Item) => window.dispatchEvent(new CustomEvent<Open>(EVENT, { detail: { list, index: list.indexOf(item) } }));

/** Shared links: #w/<design or video id> and #c/<collection>. */
function fromHash(): Open | null {
  const [, kind, key] = location.hash.match(/^#(w|c)\/([\w-]+)$/) ?? [];
  if (kind === "c") { const c = COLLECTIONS.get(key); return c ? { list: c.works, index: 0 } : null; }
  const list: Item[] = key?.startsWith("v") ? VIDEOS : WORKS;
  const index = list.findIndex((i) => String(i.id) === key);
  return index < 0 ? null : { list, index };
}

function VideoStage({ item }: { item: Video }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    // Sound first; browsers that refuse get a muted start.
    v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
    return () => v.pause();
  }, []);
  return <video ref={ref} src={clip(item)} poster={thumb(item)} controls loop playsInline className="max-h-full max-w-full rounded-2xl" aria-label={item.title} />;
}

const Detail = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between gap-6 border-t border-white/15 py-3 text-[14px]"><dt className="text-white/70">{label}</dt><dd className="text-right font-medium">{value}</dd></div>
);

export function Viewer() {
  const dialog = useRef<HTMLDialogElement>(null), strip = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<Open | null>(null);
  const pushed = useRef(false), startX = useRef<number | null>(null);

  useEffect(() => {
    const show = (next: Open) => { setView(next); if (!dialog.current?.open) dialog.current?.showModal(); };
    const onOpen = (e: Event) => {
      const next = (e as CustomEvent<Open>).detail;
      history.pushState(null, "", `#w/${next.list[next.index].id}`);
      pushed.current = true;
      show(next);
    };
    const onPop = () => { if (!fromHash()) { pushed.current = false; dialog.current?.close(); } };
    const linked = fromHash();
    if (linked) show(linked);
    window.addEventListener(EVENT, onOpen);
    window.addEventListener("popstate", onPop);
    return () => { window.removeEventListener(EVENT, onOpen); window.removeEventListener("popstate", onPop); };
  }, []);

  const item = view?.list[view.index];
  const go = useCallback((index: number) => setView((v) => v && { ...v, index: (index + v.list.length) % v.list.length }), []);

  useEffect(() => {
    if (!item) return;
    history.replaceState(null, "", `#w/${item.id}`);
    const el = strip.current, on = el?.querySelector<HTMLElement>("[aria-current]");
    if (el && on) el.scrollTo({ left: on.offsetLeft - (el.clientWidth - on.offsetWidth) / 2, behavior: reducedMotion() ? "auto" : "smooth" });
  }, [item]);

  // Closing steps back over the entry that opening added, so the browser's back button behaves too.
  const onClose = () => {
    setView(null);
    if (pushed.current) { pushed.current = false; history.back(); }
    else if (/^#(w|c)\//.test(location.hash)) history.replaceState(null, "", location.pathname + location.search);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (!view || (e.target as Element).tagName === "VIDEO") return;
    if (e.key === "ArrowRight") go(view.index + 1);
    if (e.key === "ArrowLeft") go(view.index - 1);
  };
  const collection = item && !isVideo(item) ? COLLECTIONS.get(item.col)! : null;
  const arrow = "absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-night/60 text-white transition-colors hover:bg-brand";

  return (
    <dialog ref={dialog} onClose={onClose} onKeyDown={onKeyDown} aria-label={item ? `${item.title}, ${item.brand}` : "Studio work"} className="on-dark m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-night text-white backdrop:bg-night">
      {view && item && (
        <div className="grid h-full grid-rows-[minmax(0,1fr)_auto] lg:grid-cols-[minmax(0,1fr)_360px] lg:grid-rows-1">
          <div className="grid min-h-0 grid-rows-[minmax(0,1fr)_auto]">
            <div
              className="relative min-h-0"
              onPointerDown={(e) => { startX.current = isVideo(item) ? null : e.clientX; }}
              onPointerUp={(e) => { const x = startX.current; startX.current = null; if (x !== null && Math.abs(e.clientX - x) > 50) go(view.index + (e.clientX < x ? 1 : -1)); }}
            >
              <button type="button" onClick={() => go(view.index - 1)} aria-label="Previous" className={cn(arrow, "left-3 lg:left-6")}><ChevronLeft size={22} /></button>
              <div className="absolute inset-4 flex items-center justify-center lg:inset-8">{isVideo(item)
                ? <VideoStage key={item.id} item={item} />
                : <img key={item.id} src={full(item)} alt={`${item.title}, ${FORMATS[item.fmt].toLowerCase()} for ${item.brand}`} width={item.w} height={item.h} draggable={false} className="fade-up h-auto max-h-full w-auto max-w-full touch-pan-y rounded-2xl object-contain select-none" />}</div>
              <button type="button" onClick={() => go(view.index + 1)} aria-label="Next" className={cn(arrow, "right-3 lg:right-6")}><ChevronRight size={22} /></button>
            </div>
            <div ref={strip} className="relative hidden gap-2 overflow-x-auto p-4 [scrollbar-width:none] sm:flex">
              {view.list.map((x, i) => (
                <button key={x.id} type="button" onClick={() => go(i)} aria-label={x.title} aria-current={i === view.index || undefined} className={cn("h-16 w-13 shrink-0 overflow-hidden rounded-lg border-2 transition", i === view.index ? "border-brand-soft" : "border-transparent opacity-50 hover:opacity-100")}>
                  <img src={thumb(x)} alt="" loading="lazy" className="size-full object-cover" />
                </button>
              ))}
            </div>
          </div>
          <div className="flex max-h-[42dvh] flex-col overflow-y-auto border-t border-white/12 p-5 lg:max-h-none lg:border-t-0 lg:border-l lg:p-8">
            <div className="flex items-center justify-between">
              <span className="text-[14px] text-white/70 tabular-nums">{view.index + 1} / {view.list.length}</span>
              <button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label="Close" className="grid size-10 place-items-center rounded-full bg-white/12 transition-colors hover:bg-brand"><X size={18} /></button>
            </div>
            <div aria-live="polite" className="mt-4 lg:mt-auto">
              <p className="text-[14px] font-medium text-brand-soft">{item.brand}</p>
              <h2 className="mt-1 text-[22px] leading-[1.25] font-semibold lg:text-[28px]">{item.title}</h2>
            </div>
            <dl className="mt-5">
              {isVideo(item)
                ? <><Detail label="Type" value={VIDEO_TYPES[item.type]} /><Detail label="Category" value={item.cat} /><Detail label="Length" value={minutes(item.dur)} /><Detail label="Made with" value="AI, directed & edited by our team" /></>
                : <><Detail label="Collection" value={collection!.name} /><Detail label="Industry" value={INDUSTRIES[item.ind]} /><Detail label="Format" value={FORMATS[item.fmt]} /></>}
            </dl>
            {collection && (
              <div className="border-t border-white/15 pt-4">
                <p className="text-[14px] leading-[1.6] text-white/75">{collection.desc}</p>
                {view.list !== collection.works && <button type="button" onClick={() => setView({ list: collection.works, index: collection.works.indexOf(item as Work) })} className="btn-base mt-4 h-10 w-full bg-white px-6 text-[14px] font-medium text-brand hover:bg-blush">Open {collection.name}</button>}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
