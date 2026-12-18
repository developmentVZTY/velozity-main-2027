"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { track } from "@/lib/events";
import { closeOnBackdrop } from "./dialog";

type Entry = { title: string; description: string; type: string; url: string };

export function SearchDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [pages, setPages] = useState<Entry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const open = () => {
      if (dialog.current?.open) return;
      dialog.current?.showModal();
      setPages((current) => {
        if (!current) {
          fetch("/search-index.json")
            .then((r) => (r.ok ? r.json() : Promise.reject()))
            .then((data) => { setPages(data); setFailed(false); })
            .catch(() => setFailed(true));
        }
        return current;
      });
    };
    window.addEventListener("vzty:open-search", open);
    return () => window.removeEventListener("vzty:open-search", open);
  }, []);

  useEffect(() => {
    const term = query.trim();
    if (!term) return;
    const id = setTimeout(() => track("search", { search_term: term }), 1500);
    return () => clearTimeout(id);
  }, [query]);

  const results = useMemo(() => {
    const q = query.toLowerCase().trim();
    return (pages ?? []).filter((p) => !q || `${p.title} ${p.description} ${p.type}`.toLowerCase().includes(q)).slice(0, 8);
  }, [pages, query]);

  return (
    <dialog ref={dialog} aria-labelledby="search-title" onClick={closeOnBackdrop} className="m-auto mt-[10vh] w-[min(680px,calc(100%-32px))] rounded-[20px] bg-white p-6 text-ink shadow-[0_30px_80px_rgb(0_0_0/0.25)] backdrop:bg-black/50 md:p-8">
      <div className="flex items-center justify-between gap-4">
        <h2 id="search-title" className="text-[20px] font-semibold md:text-[24px]">What would you like to explore?</h2>
        <button type="button" aria-label="Close search" onClick={() => dialog.current?.close()} className="grid size-9 shrink-0 place-items-center rounded-full bg-ice hover:bg-brand hover:text-white"><X size={18} /></button>
      </div>
      <label className="mt-5 flex h-12 items-center gap-3 rounded-xl border border-line px-4 focus-within:border-brand">
        <Search size={18} className="text-muted" aria-hidden="true" />
        <span className="sr-only">Search pages</span>
        <input type="search" autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try voice AI, construction, or data…" autoComplete="off" className="w-full bg-transparent text-[16px] outline-none" />
      </label>
      <div aria-live="polite" className="mt-3 min-h-[120px]">
        {failed ? <p className="p-3 text-muted">Search is unavailable. Explore all pages from the footer.</p>
          : !pages ? <p className="p-3 text-muted">Loading pages…</p>
          : results.length === 0 ? <p className="p-3 text-muted">No matching pages. Try another service, industry, or topic.</p>
          : results.map((r) => (
            <Link key={r.url} href={r.url} prefetch={false} onClick={() => dialog.current?.close()} className="group flex items-center justify-between gap-4 rounded-xl p-3 hover:bg-ice">
              <span><b className="block text-[15px] leading-5 font-semibold">{r.title}</b><small className="text-[12px] text-muted">{r.type}</small></span>
              <ArrowRight size={16} className="shrink-0 text-brand transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
      </div>
      <p className="mt-3 text-[13px] text-muted">Search across services, solutions, industries, and insights.</p>
    </dialog>
  );
}
