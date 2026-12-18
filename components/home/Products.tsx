"use client";

import Image from "next/image";
import Link from "next/link";
import products from "@/content/products.json";
import { cn } from "@/lib/cn";
import { useCarousel } from "@/lib/hooks";
import { sized } from "@/lib/images";
import { CarouselControls } from "@/components/ui/CarouselControls";
import { ArrowUpRight, Button, SectionHeading } from "@/components/ui/primitives";

export function Products() {
  const { track, active, go, hold } = useCarousel(products.length);
  return (
    <section data-section="products" className="overflow-hidden bg-sky py-12 md:py-20">
      <SectionHeading label="Our products" title="Purpose-built AI operating systems for every industry." text="AI appliances you can plug in today, and the software that runs on them." className="container-x [&>p]:text-slate" />
      <div {...hold}>
        <ul ref={track} tabIndex={0} aria-label="Products" className="carousel mt-8 gap-4 pb-9 md:mt-12 md:gap-8">
          {products.map((p, i) => {
            const on = i === active;
            return (
              <li key={p.href} className="w-[286px] shrink-0 snap-start md:w-[384px]">
                <Link href={p.href} className={cn("card-hover group flex h-full flex-col rounded-3xl p-4 shadow-card transition-colors duration-500 hover:bg-royal hover:text-white md:p-6", on ? "bg-royal text-white" : "bg-white text-ink")}>
                  <span className={cn("block aspect-[16/10] overflow-hidden rounded-xl", p.kind === "Hardware" ? "bg-white" : "bg-ice")}>
                    <Image src={sized(p.img, 800)} alt={`${p.title} ${p.kind === "Hardware" ? "device" : "dashboard"}`} width={1586} height={992} loading="lazy" className={cn("size-full", p.kind === "Hardware" ? "object-contain" : "object-cover object-left-top")} />
                  </span>
                  <span className={cn("mt-5 text-[12px] font-bold tracking-[0.04em] uppercase transition-colors duration-500 group-hover:text-white/85", on ? "text-white/85" : "text-royal")}>{p.kind}</span>
                  <h3 className="mt-1 text-[20px] leading-[1.33] font-semibold md:text-[24px]">{p.title}</h3>
                  <p className={cn("mt-2 line-clamp-3 text-[14px] leading-[1.6] transition-colors duration-500 group-hover:text-white/90 md:text-[15px]", on ? "text-white/90" : "text-slate")}>{p.text}</p>
                  <span className="mt-auto flex items-center gap-2.5 pt-5 text-[14px] font-bold">Explore product <ArrowUpRight size={11} /></span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="container-x -mt-6 flex flex-col items-center md:mt-0">
          <CarouselControls count={products.length} active={active} go={go} label="product" />
          <div className="mt-7 flex flex-wrap justify-center gap-3"><Button href="/products/">All software</Button><Button href="/hardware/" variant="outline" className="bg-white">All hardware</Button></div>
        </div>
      </div>
    </section>
  );
}
