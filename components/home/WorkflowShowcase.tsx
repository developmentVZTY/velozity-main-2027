"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUp, BookOpen, Check, FileText, Phone, Workflow } from "lucide-react";
import { cn } from "@/lib/cn";
import { track } from "@/lib/events";
import { reducedMotion, useInView } from "@/lib/hooks";
import { ArrowUpRight, Button, Pill } from "@/components/ui/primitives";

// The three scenarios, steps, timings and log lines of the live workflow demo.
const scenarios = [
  {
    name: "Invoice Processing", icon: FileText, metrics: ["2.4s", "98.7%", "Required"],
    steps: ["Document received", "Extract & classify", "Route for approval", "Update system"],
    logs: [["Agent initialized workflow", "0.0s"], ["Document parsed successfully", "0.3s"], ["Fields extracted via OCR + LLM", "1.1s"], ["Confidence below threshold — flagged", "1.6s", "!"], ["Routed to approver queue", "2.0s"], ["System updated — invoice posted", "2.4s"]],
  },
  {
    name: "Voice Conversation", icon: Phone, metrics: ["1.8s", "99.1%", "Not needed"],
    steps: ["Call connected", "Intent detected", "Response generated", "Action executed"],
    logs: [["Voice stream connected", "0.0s"], ["Speech-to-text transcription active", "0.2s"], ["Intent classified: billing query", "0.7s"], ["Knowledge base searched", "1.0s"], ["Response synthesized via TTS", "1.4s"], ["Call summary logged to CRM", "1.8s"]],
  },
  {
    name: "Knowledge Query", icon: BookOpen, metrics: ["1.2s", "97.3%", "Not needed"],
    steps: ["Query received", "Sources retrieved", "Answer synthesized", "Citation linked"],
    logs: [["Query ingested from chat", "0.0s"], ["Embedding search across 12k docs", "0.3s"], ["Top 5 sources ranked", "0.6s"], ["Cross-referencing compliance DB", "0.8s", "!"], ["Answer synthesized with citations", "1.0s"], ["Response delivered to user", "1.2s"]],
  },
];
const stages = ["Ingest", "Process", "Decide", "Act"];
const chips = [["Voice AI", "/solutions/voice-ai/"], ["Knowledge RAG", "/solutions/enterprise-knowledge/"], ["Doc Intelligence", "/solutions/agentic-workflows/"], ["Predictive", "/services/custom-ai-development/"]];

export function WorkflowShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [index, setIndex] = useState(0);
  const [beat, setBeat] = useState(0); // one log line per beat
  const s = scenarios[index];
  const total = s.logs.length;

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion()) { const id = setTimeout(() => setBeat(total), 0); return () => clearTimeout(id); }
    const id = setTimeout(() => setBeat((b) => (b >= total + 4 ? 0 : b + 1)), beat === 0 ? 400 : 850);
    return () => clearTimeout(id);
  }, [beat, inView, total]);

  const shown = Math.min(beat, total);
  const stage = Math.min(4, Math.floor((shown / total) * 4));
  const choose = (i: number) => { setIndex(i); setBeat(0); track("awe_tab_switch", { event_category: "engagement", scenario: scenarios[i].name }); };

  return (
    <section id="possibilities" data-section="workflow" className="on-dark relative overflow-hidden bg-night pt-12 pb-8 text-white md:pt-24 md:pb-14">
      <div className="absolute inset-0 [background:linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px)_0_0/56px_56px,linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)_0_0/56px_56px] [mask-image:radial-gradient(70%_70%_at_50%_40%,#000,transparent)]" aria-hidden="true" />
      <div className="absolute top-[26%] left-1/2 h-[520px] w-[1000px] max-w-full -translate-x-1/2 [background:radial-gradient(50%_50%_at_50%_50%,rgb(23_70_234/0.42),transparent)]" aria-hidden="true" />
      <div className="container-x relative">
        <div className="flex flex-col items-center text-center" data-reveal>
          <Pill dark><Workflow size={15} aria-hidden="true" />Agentic workflow engine</Pill>
          <h2 className="mt-5 max-w-[640px] text-[24px] leading-[1.12] font-bold tracking-[-0.01em] md:text-[40px]">Your workflow runs itself. <span className="text-royal-soft">You stay in control.</span></h2>
          <p className="mt-5 max-w-[560px] text-[14px] leading-[1.7] text-white/70 md:text-[17px]">Agentic workflows that handle the repetitive, route the complex, and keep your team in control.</p>
        </div>

        <div ref={ref} className="relative mx-auto mt-8 max-w-[800px] rounded-3xl border border-white/14 bg-linear-to-b from-white/[0.09] to-white/[0.05] p-4 shadow-[0_40px_100px_-30px_rgb(23_70_234/0.6)] md:mt-12 md:p-5" data-reveal>
          <div className="flex items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white"><Image src="/assets/img/logo-mark-64.webp" alt="" width={64} height={64} className="size-5 object-contain" /></span>
            <p className="text-[15px] font-medium md:text-[17px]">{s.name}</p>
            <p className="ml-auto flex items-center gap-2 text-[12px] font-semibold text-white/75"><i className={cn("size-2 rounded-full", shown < total ? "animate-pulse bg-royal-soft" : "bg-[#34d399]")} aria-hidden="true" />{shown < total ? "Running" : "Complete"}</p>
          </div>

          <ol className="mt-5 grid grid-cols-2 gap-2.5 md:grid-cols-4">
            {stages.map((name, i) => (
              <li key={name} className={cn("rounded-xl border p-3 transition-colors duration-500", i < stage ? "border-royal-soft/40 bg-royal/30" : i === stage ? "border-royal-soft bg-royal/55" : "border-white/10 bg-white/[0.03]")}>
                <p className="flex items-center justify-between text-[12px] font-semibold text-white/75">{name}{i < stage && <Check size={14} className="text-royal-soft" aria-label="Done" />}</p>
                <p className="mt-1 text-[13px] leading-[1.35] font-semibold md:text-[14px]">{s.steps[i]}</p>
              </li>
            ))}
          </ol>

          <div className="mt-3 grid gap-3 md:grid-cols-[1fr_210px]">
            <ul className="min-h-[190px] rounded-xl border border-white/10 bg-black/35 p-4 text-[12.5px] leading-[26px] md:text-[13px]" aria-label="Activity log">
              {s.logs.slice(0, shown).map(([line, time, flag]) => (
                <li key={index + line} className="fade-up flex items-center gap-2.5">
                  <i className={cn("size-1.5 shrink-0 rounded-full", flag ? "bg-[#fbbf24]" : "bg-[#34d399]")} aria-hidden="true" />
                  <span className="min-w-0 flex-1 truncate text-white/85">{line}</span><time className="text-white/60 tabular-nums">{time}</time>
                </li>
              ))}
            </ul>
            <dl className="grid grid-cols-3 gap-2 md:grid-cols-1">
              {["Processing time", "Confidence", "Human review"].map((label, i) => (
                <div key={label} className="flex flex-col justify-center rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 md:px-4">
                  <dt className="text-[11px] leading-4 text-white/70">{label}</dt><dd className="text-[14px] leading-6 font-semibold md:text-[16px]">{s.metrics[i]}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a workflow">
              {scenarios.map((x, i) => (
                <button key={x.name} type="button" aria-pressed={i === index} onClick={() => choose(i)} className={cn("flex h-9 items-center gap-2 rounded-full border px-3.5 text-[12px] font-semibold transition-colors md:text-[13px]", i === index ? "border-white bg-white text-royal" : "border-white/16 text-white hover:border-white/50")}><x.icon size={14} aria-hidden="true" />{x.name}</button>
              ))}
            </div>
            <Link href="/solutions/agentic-workflows/" aria-label="Explore agentic workflows" className="hidden size-11 shrink-0 place-items-center rounded-full bg-white text-night transition-transform hover:-translate-y-0.5 sm:grid"><ArrowUp size={20} /></Link>
          </div>
        </div>

        <div className="mt-7 text-center">
          <p className="text-[12px] text-white/60">Or explore one capability at a time</p>
          <ul className="mt-3 flex flex-wrap justify-center gap-2">
            {chips.map(([label, href]) => <li key={label}><Link href={href} className="card-hover flex h-9 items-center gap-2 rounded-full border border-white/16 px-4 text-[13px] font-medium transition-colors hover:border-white/50 hover:bg-white/5">{label}<ArrowUpRight size={9} className="opacity-60" /></Link></li>)}
          </ul>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row md:mt-12">
          <Image src="/assets/img/logo-light-370.webp" alt="Velozity Global Solutions" width={370} height={104} loading="lazy" className="h-9 w-auto" />
          <Button href="/solutions/agentic-workflows/" variant="ghost" arrow className="border-white/25 hover:text-night">Explore agentic workflows</Button>
        </div>
      </div>
    </section>
  );
}
