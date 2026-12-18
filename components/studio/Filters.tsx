"use client";

import { cn } from "@/lib/cn";

export function Filters({ label, options, value, onChange }: { label: string; options: { key: string; name: string; count: number }[]; value: string; onChange: (key: string) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button key={o.key} type="button" aria-pressed={value === o.key} onClick={() => onChange(o.key)} className={cn("h-9 rounded-full px-4 text-[14px] font-medium transition-colors", value === o.key ? "bg-royal text-white" : "bg-white text-ink shadow-[inset_0_0_0_1px_var(--color-line)] hover:bg-sky")}>
          {o.name} <span className={value === o.key ? "text-white/80" : "text-muted"}>{o.count}</span>
        </button>
      ))}
    </div>
  );
}
