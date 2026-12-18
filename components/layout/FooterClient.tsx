"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function OfficeClock({ tz }: { tz: string }) {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const read = () => setNow(new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "short", hour: "numeric", minute: "2-digit" }).format(new Date()));
    read();
    const id = setInterval(read, 30_000);
    return () => clearInterval(id);
  }, [tz]);
  return (
    <span className="mt-auto pt-3">
      <span className="inline-flex h-6 items-center gap-1.5 rounded-full bg-brand/8 px-2.5 text-[11.5px] font-bold text-slate"><i className="size-1.5 rounded-full bg-[#22c55e]" aria-hidden="true" />{now ?? "Local time"}</span>
    </span>
  );
}

export const BackToTop = () => (
  <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="ml-2 grid size-9 place-items-center rounded-full border border-[#1f1f1f]/10 bg-white/72 transition-colors hover:bg-brand hover:text-white"><ArrowUp size={17} /></button>
);
