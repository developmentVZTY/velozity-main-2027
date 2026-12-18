"use client";

import { useRef, useState, type ReactNode } from "react";
import { Check, FileText, Sparkles, UserCheck } from "lucide-react";
import { cn } from "@/lib/cn";
import { useInView, useTicker } from "@/lib/hooks";

const STEP_MS = 2800;

const Done = ({ children, d }: { children: ReactNode; d: number }) => (
  <li className="fade-up flex items-center gap-2" style={{ "--d": `${d}ms` } as React.CSSProperties}>
    <span className="grid size-3.5 shrink-0 place-items-center rounded-full bg-brand text-white"><Check size={9} strokeWidth={3.5} /></span>{children}
  </li>
);
const Meter = ({ label, value, width }: { label: string; value: string; width: string }) => (
  <div className="mt-auto">
    <p className="flex justify-between text-[10px] text-muted"><span>{label}</span><b className="font-semibold text-brand">{value}</b></p>
    <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-blush"><span className="block h-full origin-left rounded-full bg-brand [animation:fill_1.6s_ease-out_.2s_both]" style={{ width }} /></span>
  </div>
);
const panel = "flex h-full min-w-0 flex-col rounded-lg border border-line bg-white p-3 text-[11px] leading-4 font-semibold text-ink";

const Invoice = ({ scanning }: { scanning?: boolean }) => (
  <div className="relative h-full overflow-hidden rounded-lg border border-line bg-white p-3">
    <p className="flex items-center gap-1.5 text-[11px] font-semibold"><FileText size={13} className="text-brand" />Invoice</p>
    <div className="mt-3 space-y-2" aria-hidden="true">
      {["70%", "48%", "86%", "86%", "60%"].map((w, i) => (
        <span key={i} className={cn("block h-1.5 rounded-full", !scanning && i % 2 === 0 ? "bg-brand/30" : "bg-[#e8e8e8]")} style={{ width: w }} />
      ))}
      <span className="ml-auto block h-4 w-12 rounded bg-brand/12" />
    </div>
    {scanning && <span className="absolute inset-x-0 top-2 h-5 border-b-2 border-brand bg-linear-to-b from-transparent to-brand/15 [animation:scan_2.4s_ease-in-out_infinite]" aria-hidden="true" />}
  </div>
);

// Stages, labels and figures of the workflow engine shown on the current site.
const steps: { name: string; status: string; text: string; visual: ReactNode }[] = [
  {
    name: "Ingest", status: "Reading", text: "Document received. The agent starts the workflow and parses the file.",
    visual: (
      <div className="grid h-full grid-cols-[40%_1fr] gap-2">
        <Invoice scanning />
        <div className={panel}>
          <ul className="space-y-2.5"><Done d={150}>Workflow initialized</Done><Done d={650}>Document parsed</Done><Done d={1150}>Classified: Invoice</Done></ul>
          <Meter label="Ingest" value="0.8s" width="100%" />
        </div>
      </div>
    ),
  },
  {
    name: "Process", status: "Extracting", text: "Extract and classify. Fields are read with OCR and a language model.",
    visual: (
      <div className="grid h-full grid-cols-[1fr_40%] gap-2">
        <div className={panel}>
          <ul className="space-y-2">
            {["Vendor", "Line items", "Tax", "Total"].map((f, i) => (
              <li key={f} className="fade-up flex items-center justify-between gap-3 border-b border-dashed border-[#d2d2d2] pb-1.5" style={{ "--d": `${i * 260}ms` } as React.CSSProperties}>{f}<span className="h-1.5 w-14 rounded-full bg-brand/25" aria-hidden="true" /></li>
            ))}
          </ul>
          <Meter label="Confidence" value="98.7%" width="98.7%" />
        </div>
        <Invoice />
      </div>
    ),
  },
  {
    name: "Decide", status: "In review", text: "Route for approval. Anything uncertain goes to a person first.",
    visual: (
      <div className="grid h-full grid-cols-2 gap-2">
        <div className="flex h-full flex-col rounded-lg bg-night p-3 text-[10px] leading-[1.5] font-medium text-white">
          <p className="fade-up flex gap-1.5"><i className="mt-1 size-1.5 shrink-0 rounded-full bg-[#34d399]" />Fields extracted</p>
          <p className="fade-up mt-2 flex gap-1.5" style={{ "--d": "400ms" } as React.CSSProperties}><i className="mt-1 size-1.5 shrink-0 rounded-full bg-[#fbbf24]" />Confidence below threshold — flagged</p>
          <p className="fade-up mt-2 flex gap-1.5" style={{ "--d": "900ms" } as React.CSSProperties}><i className="mt-1 size-1.5 shrink-0 rounded-full bg-[#34d399]" />Routed to approver queue</p>
        </div>
        <div className={cn(panel, "items-center justify-center text-center")}>
          <span className="grid size-10 place-items-center rounded-full bg-brand/10 text-brand"><UserCheck size={19} /></span>
          <p className="mt-2.5">Human review</p>
          <p className="mt-1.5 rounded-full bg-brand px-3 py-0.5 text-[10px] text-white">Required</p>
        </div>
      </div>
    ),
  },
  {
    name: "Act", status: "Live", text: "Update system. The approved invoice is posted where it belongs.",
    visual: (
      <div className="grid h-full grid-cols-[1fr_38%] gap-2">
        <div className={cn(panel, "relative overflow-hidden")}>
          <p className="text-[10px] font-medium text-muted">Processing time</p>
          <p className="text-[22px] leading-7 font-semibold tracking-[-0.02em]">2.4s</p>
          <svg viewBox="0 0 220 70" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[72px] w-full" aria-hidden="true">
            <path d="M0 58C30 54 44 36 72 40s40 14 68-6 48-22 80-26v62H0Z" fill="#ed1c24" opacity=".1" />
            <path d="M0 58C30 54 44 36 72 40s40 14 68-6 48-22 80-26" fill="none" stroke="#ed1c24" strokeWidth="2" pathLength="1" strokeDasharray="1" strokeDashoffset="1" className="[animation:draw_1.4s_ease-out_.1s_forwards]" />
          </svg>
        </div>
        <div className={cn(panel, "justify-between")}>
          <ul className="space-y-2.5"><Done d={200}>Approved</Done><Done d={600}>Posted</Done></ul>
          <p className="fade-up rounded-full bg-[#0e8f5a] px-2 py-1 text-center text-[10px] text-white" style={{ "--d": "1000ms" } as React.CSSProperties}>System updated</p>
        </div>
      </div>
    ),
  },
];

export function HeroWorkflow() {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const inView = useInView(ref);
  useTicker(() => setStep((s) => (s + 1) % steps.length), STEP_MS, inView);
  const s = steps[step];

  return (
    <div ref={ref} className="relative overflow-hidden rounded-[28px] border border-line bg-ice p-4 sm:p-10">
      <div className="absolute inset-0 [background:radial-gradient(60%_42%_at_50%_100%,rgb(237_28_36/0.28),transparent),radial-gradient(rgb(237_28_36/0.16)_1px,transparent_1px)_0_0/22px_22px]" aria-hidden="true" />
      <div className="relative rounded-2xl border border-line bg-white px-5 py-[18px] shadow-float sm:px-6">
        <p className="flex items-center gap-2.5 text-[15px] font-semibold"><span className="grid size-7 place-items-center rounded-lg bg-brand text-white"><Sparkles size={15} /></span>Agentic workflow engine</p>
        <p className="mt-3 text-[15px] leading-6 font-medium sm:text-[16px]">Invoice processing, from inbox to posted.</p>
      </div>
      <span className="relative ml-[38px] block h-7 w-px bg-brand/40" aria-hidden="true" />
      <div className="relative rounded-2xl border border-line bg-white p-5 shadow-float sm:px-6">
        <div className="flex h-7 items-center justify-between text-[15px] font-semibold">
          <p><span className="text-brand">/0{step + 1}</span> {s.name}</p>
          <p className="rounded-full bg-ice px-3 py-1 text-brand">{s.status}</p>
        </div>
        <p key={s.text} className="fade-up mt-2 min-h-[44px] text-[14px] leading-[22px] text-muted sm:text-[15px]">{s.text}</p>
        <div className="mt-4 h-[168px] rounded-xl border border-line bg-ice p-2"><div key={step} className="h-full">{s.visual}</div></div>
        <ol className="mt-4 grid grid-cols-4 gap-2">
          {steps.map((x, i) => (
            <li key={x.name}>
              <button type="button" onClick={() => setStep(i)} aria-current={i === step ? "step" : undefined} className="block w-full text-left">
                <span className="block h-[3px] overflow-hidden rounded-full bg-line">
                  <span key={i === step ? "on" : "off"} className="block h-full origin-left bg-brand" style={i === step && inView ? { animation: `fill ${STEP_MS}ms linear both` } : { transform: `scaleX(${i < step ? 1 : 0})` }} />
                </span>
                <span className={cn("mt-2 block text-[12px] font-semibold transition-colors", i <= step ? "text-ink" : "text-muted")}>{x.name}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
