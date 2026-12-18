"use client";

import Link from "next/link";
import testimonials from "@/content/testimonials.json";
import { cn } from "@/lib/cn";
import { useCarousel } from "@/lib/hooks";
import { CarouselControls } from "@/components/ui/CarouselControls";
import { SectionHeading } from "@/components/ui/primitives";

export function Testimonials() {
  const { track, active, go, hold } = useCarousel(testimonials.length, { align: "center", interval: 5500 });
  return (
    <section data-section="testimonials" className="overflow-hidden bg-white pb-12 md:pb-24">
      <SectionHeading label="Testimonials" title="What our clients have to say" text="In their own words, from the pages of the products they use." className="container-x" />
      <div {...hold}>
        <ul ref={track} tabIndex={0} aria-label="Testimonials" className="carousel carousel-center mt-8 gap-4 md:mt-12 md:gap-6">
          {testimonials.map((t, i) => (
            <li key={t.name + t.product} className={cn("flex w-[300px] shrink-0 snap-center flex-col rounded-3xl bg-ice p-6 transition-opacity duration-500 md:w-[456px] md:p-8", i !== active && "opacity-50")}>
              <h3 className="text-[18px] leading-[1.4] font-medium md:text-[20px]">{t.stat}</h3>
              <blockquote className="mt-4 text-[14px] leading-[1.6] text-[#5f5f5f] md:text-[15px]">“{t.quote}”</blockquote>
              <footer className="mt-auto pt-6">
                <p className="text-[15px] font-medium">{t.name}</p>
                <p className="text-[13px] leading-[1.5] text-[#6f6f6f]">{t.role}</p>
                <Link href={t.href} tabIndex={i === active ? 0 : -1} className="mt-2 inline-block text-[13px] font-semibold text-brand hover:underline">{t.product}</Link>
              </footer>
            </li>
          ))}
        </ul>
        <CarouselControls count={testimonials.length} active={active} go={go} label="testimonial" dots />
      </div>
    </section>
  );
}
