"use client";

import Link from "next/link";
import { useState } from "react";
import { useTicker } from "@/lib/hooks";
import { ArrowUpRight, Button } from "@/components/ui/primitives";
import { HeroWorkflow } from "./HeroWorkflow";

const audiences = [
  ["business.", "AI that takes care of the everyday.", "So your people can focus on what comes next."],
  ["hospital.", "Automating patient intake, billing & records.", "So clinicians can focus on care, not paperwork."],
  ["construction.", "Streamlining bids, compliance & site reports.", "So your crews can focus on building, not filing."],
  ["bank.", "Powering fraud detection, KYC & loan processing.", "So your team can focus on clients, not checklists."],
  ["real estate.", "Handling leads, contracts & tenant comms.", "So agents can focus on closing, not chasing."],
  ["retail.", "Managing inventory, support & demand forecasting.", "So your staff can focus on customers, not spreadsheets."],
  ["contact center.", "Routing calls, summarizing tickets & training agents.", "So your team can focus on conversations that matter."],
];

const stats = [["550+", "Projects delivered"], ["30+", "Industries served"], ["9", "Global markets"]];

export function Hero() {
  const [i, setI] = useState(0);
  useTicker(() => setI((n) => (n + 1) % audiences.length), 3400, true);
  const [word, lead, follow] = audiences[i];

  return (
    <section data-section="hero" className="bg-white">
      <div className="container-x grid items-center gap-12 pt-10 pb-12 md:pt-[72px] lg:grid-cols-[minmax(0,642px)_minmax(0,526px)] lg:justify-between lg:gap-10 lg:pt-[87px] lg:pb-11">
        <div className="min-w-0">
          <p className="inline-flex min-h-8 items-center gap-2 rounded-full border border-line px-4 py-1 text-[12px] font-bold text-[#545454] uppercase md:text-[13px]">
            <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />Building Better Intelligence
          </p>
          <h1 className="type-hero mt-5 text-ink md:mt-7" aria-label="We build agents that run the boring half of your business.">
            <span aria-hidden="true">We build agents that run the boring half of your{" "}<span key={word} className={`block text-brand ${i ? "fade-up" : ""}`}>{word}</span></span>
          </h1>
          <p className="type-lead mt-5 max-w-[500px] text-muted md:mt-6">
            <span key={lead} className={`block ${i ? "fade-up" : ""}`}>{lead} <br className="hidden sm:block" />{follow}</span>
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:gap-4 md:mt-10">
            <Button href="/contact/">Start a conversation</Button>
            <Button href="#possibilities" variant="outline" arrow>See what’s possible</Button>
          </div>

          <Link href="/products/labmind/" className="border-run card-hover mt-7 block max-w-[491px] rounded-[14px] p-px md:mt-10" data-track="cta_click">
            <span className="flex items-center gap-4 rounded-[13px] bg-white px-4 py-3 md:h-[57px] md:py-0 md:pl-5">
              <span className="text-[10px] leading-[1.3] font-bold tracking-[0.14em] text-ink uppercase">New<br />product</span>
              <span className="h-9 w-px bg-line" aria-hidden="true" />
              <span className="text-[16px] font-bold tracking-[-0.02em] text-ink">LabMind</span>
              <span className="hidden h-5 w-px bg-line sm:block" aria-hidden="true" />
              <span className="hidden text-[14px] text-muted sm:block">AI lab OS for diagnostics</span>
              <span className="ml-auto grid size-8 shrink-0 place-items-center rounded-full bg-blush text-brand"><ArrowUpRight size={11} /></span>
            </span>
          </Link>

          <dl className="mt-8 grid grid-cols-3 border-t border-line pt-6 md:mt-[46px] md:pt-8">
            {stats.map(([value, label], n) => (
              <div key={label} className={`flex flex-col-reverse justify-end ${n ? "border-l border-line pl-4 md:pl-8" : ""}`}>
                <dt className="mt-1 text-[12px] leading-[1.5] text-muted md:text-[15px]">{label}</dt>
                <dd className="text-[24px] leading-[1.2] font-semibold tracking-[-0.02em] text-ink md:text-[32px]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <HeroWorkflow />
      </div>
    </section>
  );
}
