"use client";

import Image from "next/image";
import Link from "next/link";
import insights from "@/content/insights.json";
import { useCarousel } from "@/lib/hooks";
import { CarouselControls } from "@/components/ui/CarouselControls";
import { ArrowUpRight, SectionHeading } from "@/components/ui/primitives";

export function Insights() {
  const { track, active, go, hold } = useCarousel(insights.length);
  return (
    <section data-section="insights" className="overflow-hidden bg-white py-12 md:py-20">
      <SectionHeading label="Resources & insights" title="Ideas for building useful AI" text="Practical thinking on workflows, voice agents, governance, and the industries we work in." className="container-x" />
      <p className="mt-4 text-center"><Link href="/insights/" className="card-hover inline-flex items-center gap-2 text-[14px] font-semibold text-brand hover:underline">View all insights <ArrowUpRight size={11} /></Link></p>
      <div {...hold}>
        <ul ref={track} tabIndex={0} aria-label="Insights" className="carousel mt-7 gap-4 pb-2 md:mt-9 md:gap-6">
          {insights.map((a) => {
            const [category, time] = a.cat.split(" · ");
            return (
              <li key={a.href} className="w-[270px] shrink-0 snap-start md:w-[300px]">
                <Link href={a.href} className="card-hover group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow duration-300 hover:shadow-[0_18px_40px_rgb(0_0_0/0.1)]">
                  <span className="relative block h-[200px] overflow-hidden md:h-[224px]">
                    <Image src={a.img} alt="" width={1600} height={800} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute top-3 left-3 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white">{category}</span>
                  </span>
                  <span className="flex flex-1 flex-col p-4">
                    <span className="flex items-start justify-between gap-3"><h3 className="text-[16px] leading-[1.3] font-bold tracking-[-0.01em] md:text-[17px]">{a.title}</h3><span className="grid size-8 shrink-0 place-items-center rounded-full bg-ice text-brand transition-colors group-hover:bg-brand group-hover:text-white"><ArrowUpRight size={10} /></span></span>
                    <span className="mt-2 line-clamp-2 text-[13px] leading-[1.55] text-muted">{a.text}</span>
                    <span className="mt-auto pt-3 text-[12px] font-semibold text-slate">{time}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <CarouselControls count={insights.length} active={active} go={go} label="article" />
      </div>
    </section>
  );
}
