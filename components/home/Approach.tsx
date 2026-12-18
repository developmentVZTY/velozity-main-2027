"use client";

import { useRef, useState } from "react";
import { Compass, FlaskConical, Hammer, TrendingUp } from "lucide-react";
import { cn } from "@/lib/cn";
import { useInView, useTicker } from "@/lib/hooks";
import { SectionHeading } from "@/components/ui/primitives";

const stages = [
  { name: "Discover", icon: Compass, text: "We map your workflows, data sources, decision points, and the people involved. Just the context that shapes a useful system." },
  { name: "Validate", icon: FlaskConical, text: "We test the approach with real inputs and the people who will use it. If something needs to change, we find out here." },
  { name: "Build", icon: Hammer, text: "Product, integrations, AI models, controls, and the operating experience, shipped as one connected system." },
  { name: "Evolve", icon: TrendingUp, text: "Release carefully, enable your team, measure what matters, and improve from evidence and feedback." },
];
const COPIES = 5, TICKS = 11, N = stages.length;

export function Approach() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [pos, setPos] = useState(N);
  const [glide, setGlide] = useState(true);
  const [hold, setHold] = useState(false);
  const move = (p: number) => { setGlide(true); setPos(p); };
  useTicker(() => move(pos + 1), 3400, inView && !hold);

  const active = pos % N;
  const Icon = stages[active].icon;

  return (
    <section data-section="approach" className="on-dark overflow-hidden bg-royal text-white">
      <div className="pt-12 pb-12 md:pt-20 md:pb-24">
        <SectionHeading label="How we work" title="Four stages. One shared understanding." tone="blue" className="container-x" />
        <div ref={ref} className="relative mt-9 md:mt-12" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
          <div className="mx-auto flex min-h-[290px] w-[288px] flex-col items-center text-center" aria-live="off">
            <span className="grid size-[88px] place-items-center rounded-[20px] bg-white/20 md:size-[104px]"><Icon key={active} size={46} strokeWidth={1.6} className="fade-up" aria-hidden="true" /></span>
            <h3 className="mt-5 text-[24px] leading-[1.6] font-semibold md:text-[28px]">{stages[active].name}</h3>
            <p key={stages[active].name} className="fade-up mt-1 text-[14px] leading-[1.6] font-medium text-white/90 md:text-[16px]">{stages[active].text}</p>
          </div>
          <svg className="mx-auto mt-2 block" width="18" height="10" viewBox="0 0 18 10" aria-hidden="true"><path d="M0 0h18L9 10Z" fill="#fff" /></svg>

          <div className="[--gap:220px] [mask-image:linear-gradient(90deg,transparent,#000_30%,#000_70%,transparent)] md:[--gap:320px]">
            <div
              className={cn("relative left-1/2 mt-6 flex w-max", glide && "transition-transform duration-700 ease-[cubic-bezier(.5,0,.1,1)]")}
              style={{ transform: `translateX(calc(var(--gap) * ${-(pos + 0.5)}))` }}
              onTransitionEnd={(e) => { if (e.target === e.currentTarget && pos >= N * (COPIES - 2)) { setGlide(false); setPos(N + active); } }}
            >
              {Array.from({ length: N * COPIES }, (_, i) => (
                <button key={i} type="button" onClick={() => move(i)} tabIndex={i >= N && i < N * 2 ? 0 : -1} aria-hidden={i < N || i >= N * 2 || undefined} aria-pressed={i % N === active} className="relative block w-[var(--gap)] shrink-0">
                  <span className={cn("absolute inset-x-0 -top-14 text-[16px] font-semibold transition-opacity duration-500 md:-top-16 md:text-[20px]", i === pos ? "opacity-0" : "opacity-60 hover:opacity-100")}>{stages[i % N].name}</span>
                  <span className="relative block h-[76px] md:h-[100px]" aria-hidden="true">
                    {Array.from({ length: TICKS }, (_, t) => {
                      const major = t === (TICKS - 1) / 2;
                      return <i key={t} className={cn("absolute inset-y-0", major ? "w-[3px] -translate-x-px bg-white" : "w-px bg-white/35")} style={{ left: `${((t + 0.5) / TICKS) * 100}%` }} />;
                    })}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
