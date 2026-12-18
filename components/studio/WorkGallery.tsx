"use client";

import { useMemo, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { useInView, useTicker } from "@/lib/hooks";
import { FORMATS, INDUSTRIES, seriesOf, thumb, WORKS, type Work } from "./data";
import { Filters } from "./Filters";
import { openViewer } from "./Viewer";

const PAGE = 20;

/** One card per brand series; a series moves through its designs while on screen. */
function SeriesCard({ series, onOpen }: { series: Work[]; onOpen: (w: Work) => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const inView = useInView(ref, 0.4);
  const [at, setAt] = useState(0);
  const [hold, setHold] = useState(false);
  const many = series.length > 1, first = series[0];
  useTicker(() => setAt((i) => (i + 1) % series.length), 2800 + (first.id % 7) * 160, inView && many && !hold);
  const formats = [...new Set(series.map((w) => FORMATS[w.fmt]))].join(" · ");

  return (
    <button ref={ref} type="button" onClick={() => onOpen(series[at])} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} className="group block w-full text-left">
      <span className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-ice md:rounded-[20px]">
        {series.map((w, i) => (i === 0 || (inView && Math.abs(i - at) < 2) || i === at) && (
          <img key={w.id} src={thumb(w)} width={w.w} height={w.h} loading="lazy" alt={i === 0 ? (many ? `${w.brand}: ${series.length} designs including ${w.title}` : `${w.title}, ${FORMATS[w.fmt].toLowerCase()} for ${w.brand}`) : ""} className="absolute inset-0 size-full object-cover transition-[translate,scale] duration-700 ease-[cubic-bezier(.6,0,.1,1)] group-hover:scale-[1.03]" style={{ translate: `${i < at ? -100 : i > at ? 100 : 0}% 0` }} />
        ))}
        {many && <span className="absolute inset-x-0 bottom-3 flex justify-center gap-1" aria-hidden="true">{series.map((w, i) => <i key={w.id} className={cn("h-1 rounded-full bg-white transition-all", i === at ? "w-4" : "w-1 opacity-60")} />)}</span>}
      </span>
      <span className="mt-3 block text-[12px] font-semibold text-royal md:text-[13px]">{INDUSTRIES[first.ind]}</span>
      <span className="mt-1 block text-[15px] leading-[1.4] font-semibold md:text-[17px]">{many ? first.brand : first.title}</span>
      <span className="mt-1 block text-[13px] text-slate md:text-[14px]">{many ? `${series.length} designs · ${formats}` : `${first.brand} · ${formats}`}</span>
    </button>
  );
}

export function WorkGallery() {
  const [industry, setIndustry] = useState("all");
  const [format, setFormat] = useState("all");
  const [shown, setShown] = useState(PAGE);

  const inFormat = useMemo(() => WORKS.filter((w) => format === "all" || w.fmt === format), [format]);
  const series = useMemo(() => seriesOf(inFormat.filter((w) => industry === "all" || w.ind === industry)), [inFormat, industry]);
  const flat = useMemo(() => series.flat(), [series]);
  const options = [
    { key: "all", name: "All work", count: inFormat.length },
    ...Object.entries(INDUSTRIES).map(([key, name]) => ({ key, name, count: inFormat.filter((w) => w.ind === key).length })),
  ];

  return (
    <>
      <div className="mt-8 flex flex-col gap-4 md:mt-10 lg:flex-row lg:items-start lg:justify-between">
        <Filters label="Filter by industry" options={options} value={industry} onChange={(v) => { setIndustry(v); setShown(PAGE); }} />
        <label className="shrink-0"><span className="sr-only">Format</span>
          <select value={format} onChange={(e) => { setFormat(e.target.value); setShown(PAGE); }} className="h-10 w-full rounded-lg border border-line bg-white px-3 text-[16px] lg:w-44 lg:text-[14px]">
            <option value="all">All formats</option>
            {Object.entries(FORMATS).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
          </select>
        </label>
      </div>
      {series.length === 0 && <p className="mt-10 rounded-2xl bg-ice p-8 text-center text-[15px] text-slate">Nothing in this combination yet. Try another filter.</p>}
      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-7 md:mt-8 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
        {series.slice(0, shown).map((s) => <SeriesCard key={`${industry}-${format}-${s[0].id}`} series={s} onOpen={(w) => openViewer(flat, w)} />)}
      </div>
      {shown < series.length && <div className="mt-10 text-center"><button type="button" onClick={() => setShown(shown + PAGE)} className="btn-base h-12 border border-royal/50 px-7 text-[16px] font-semibold text-royal hover:bg-royal hover:text-white">Load more</button></div>}
    </>
  );
}
