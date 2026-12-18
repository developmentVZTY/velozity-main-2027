import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

const arrow = "grid size-10 place-items-center rounded-full border border-royal/25 bg-white text-royal transition-colors hover:bg-royal hover:text-white";

export function CarouselControls({ count, active, go, label, dots }: { count: number; active: number; go: (i: number) => void; label: string; dots?: boolean }) {
  return (
    <div className="mt-8 flex items-center justify-center gap-3 md:gap-4">
      <button type="button" aria-label={`Previous ${label}`} onClick={() => go(active - 1)} className={arrow}><ArrowLeft size={17} /></button>
      {dots
        ? <div className="flex items-center gap-1 md:gap-2.5" aria-hidden="true">{Array.from({ length: count }, (_, i) => <span key={i} onClick={() => go(i)} className={cn("h-1.5 cursor-pointer rounded-full transition-all duration-300 md:h-2.5", i === active ? "w-4 bg-royal md:w-6" : "w-1.5 bg-[#dde1ec] hover:bg-royal-soft md:w-2.5")} />)}</div>
        : <p className="min-w-14 text-center text-[14px] font-semibold tabular-nums">{active + 1} <span className="text-slate">/ {count}</span></p>}
      <button type="button" aria-label={`Next ${label}`} onClick={() => go(active + 1)} className={arrow}><ArrowRight size={17} /></button>
    </div>
  );
}
