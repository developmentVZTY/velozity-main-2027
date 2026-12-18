"use client";

import { useEffect, useRef, useState } from "react";
import { reducedMotion, useInView } from "@/lib/hooks";

const stats = [
  { value: 550, suffix: "+", label: "Projects delivered", span: "md:col-span-7" },
  { value: 30, suffix: "+", label: "Industries served", span: "md:col-span-5" },
  { value: 9, suffix: "", label: "Global markets", span: "md:col-span-5" },
  { value: 2019, suffix: "", label: "Founded", span: "md:col-span-7" },
];

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, 0.6);
  const ran = useRef(false);
  const [n, setN] = useState(to); // The final figure is in the HTML; counting is decoration.
  useEffect(() => {
    if (!inView || ran.current || reducedMotion()) return;
    ran.current = true;
    const from = to > 1000 ? to - 40 : 0, start = performance.now();
    let raf = requestAnimationFrame(function tick(now) {
      const p = Math.min((now - start) / 1400, 1);
      setN(Math.round(from + (to - from) * (1 - (1 - p) ** 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref} className="tabular-nums">{n}{suffix}</span>;
}

export function Stats() {
  return (
    <section data-section="stats" className="on-dark section-y bg-royal text-white">
      <div className="container-inset">
        <h2 className="max-w-[760px] text-[28px] leading-[1.3] font-semibold md:text-[44px]" data-reveal>Never tell us the odds.<br />Tell us the problem.</h2>
        <p className="mt-5 max-w-[560px] text-[15px] leading-[1.6] font-medium text-white/90 md:mt-8 md:text-[16px]" data-reveal>From software engineering and design to AI products, intelligent automation, and agentic workflows. One team. One vision. Building Better Intelligence.</p>
        <dl className="mt-8 grid grid-cols-2 gap-3 md:mt-12 md:grid-cols-12 md:gap-6">
          {stats.map((s, i) => (
            <div key={s.label} className={`flex flex-col rounded-2xl border border-white/10 bg-white/10 p-5 md:min-h-[205px] md:p-8 ${s.span}`} data-reveal style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties}>
              <span className="text-[16px] font-medium md:text-[20px]" aria-hidden="true">/0{i + 1}</span>
              <dt className="order-3 mt-1 text-[12px] leading-[1.5] font-semibold uppercase md:text-[14px]">{s.label}</dt>
              <dd className="order-2 mt-4 text-[34px] leading-[1.16] font-bold md:mt-7 md:text-[44px]"><CountUp to={s.value} suffix={s.suffix} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
