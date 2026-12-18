"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, domAnimation, LazyMotion } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRight, CalendarDays, ChevronDown, Search } from "lucide-react";
import { cn } from "@/lib/cn";
import { nav, type NavGroup } from "@/lib/site";
import { openSearch } from "@/lib/events";
import { LinkIcon } from "@/components/ui/icons";
import { ArrowUpRight } from "@/components/ui/primitives";
import { AnnouncementBar } from "./AnnouncementBar";

const isGroup = (i: (typeof nav)[number]): i is NavGroup => "links" in i;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});

  // Close everything when the route changes.
  const [seen, setSeen] = useState(pathname);
  if (seen !== pathname) { setSeen(pathname); setOpen(null); setDrawer(false); }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (open) triggers.current[open]?.focus();
      setOpen(null);
      setDrawer(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    document.documentElement.style.overflow = drawer ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [drawer]);

  const schedule = (label: string | null, ms: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(label), ms);
  };
  const active = nav.filter(isGroup).find((g) => g.label === open);

  return (
    <LazyMotion features={domAnimation} strict>
    <header className="sticky top-0 z-50" onMouseLeave={() => schedule(null, 140)}>
      <AnnouncementBar />
      <div className="relative border-b border-[#dfe4ef] bg-[#f8faff]">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <Link href="/" aria-label="Velozity Global home" className="shrink-0">
            <Image src="/assets/img/logo-dark-370.webp" alt="Velozity Global Solutions" width={370} height={104} priority className="-ml-3 h-11 w-auto max-w-none" />
          </Link>

          <nav aria-label="Main navigation" className="hidden nav:block">
            <ul className="flex items-center gap-[22px]">
              {nav.map((item) => (
                <li key={item.label} onMouseEnter={() => schedule(isGroup(item) ? item.label : null, open ? 60 : 110)}>
                  {isGroup(item) ? (
                    <button
                      type="button"
                      ref={(el) => { triggers.current[item.label] = el; }}
                      aria-expanded={open === item.label}
                      aria-controls="mega"
                      onClick={() => { clearTimeout(timer.current); setOpen(open === item.label ? null : item.label); }}
                      className={cn("flex h-16 items-center gap-1 text-[15px] font-medium text-[#1e293b] transition-colors hover:text-royal", (open === item.label || pathname.startsWith(item.all)) && "text-royal")}
                    >
                      {item.label}
                      <ChevronDown size={16} strokeWidth={2.2} className={cn("transition-transform duration-200", open === item.label && "rotate-180")} />
                    </button>
                  ) : (
                    <Link href={item.href!} aria-current={pathname === item.href ? "page" : undefined} className={cn("flex h-16 items-center text-[15px] font-medium text-[#1e293b] transition-colors hover:text-royal", pathname.startsWith(item.href!) && "text-royal")}>{item.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            <button type="button" onClick={openSearch} aria-label="Search" className="grid size-10 place-items-center rounded-lg text-[#1e293b] transition-colors hover:bg-royal/8 hover:text-royal"><Search size={19} /></button>
            <Link href="/contact/" data-track="cta_click" className="btn-base hidden h-10 bg-royal-deep px-6 text-[14px] font-semibold text-white hover:bg-[#1740b4] sm:inline-flex">Let’s talk</Link>
            <button type="button" aria-label={drawer ? "Close navigation" : "Open navigation"} aria-expanded={drawer} aria-controls="drawer" onClick={() => setDrawer(!drawer)} className="grid size-10 place-items-center nav:hidden">
              <span className="relative block h-4 w-[22px]" aria-hidden="true">
                {[0, 7, 14].map((y, i) => (
                  <span key={y} className="absolute left-0 h-[1.5px] w-full bg-[#1e293b] transition-all duration-300" style={{ top: drawer ? 7 : y, transform: drawer ? (i === 0 ? "rotate(45deg)" : i === 2 ? "rotate(-45deg)" : "scaleX(0)") : "none" }} />
                ))}
              </span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {active && (
            <m.div
              id="mega"
              initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2, ease: "easeOut" }}
              onMouseEnter={() => clearTimeout(timer.current)}
              className="absolute inset-x-0 top-full hidden nav:block"
            >
              <div className="mx-auto grid w-[min(1248px,calc(100%-32px))] grid-cols-[264px_1fr_232px] gap-6 rounded-b-[20px] border border-t-0 border-line bg-white p-3 pr-6 shadow-[0_24px_60px_rgb(1_8_61/0.12)]">
                <div className="flex flex-col rounded-xl bg-mist p-6">
                  <p className="text-[12px] font-semibold tracking-[0.1em] text-muted uppercase">{active.label}</p>
                  <p className="mt-3 text-[20px] leading-[1.25] font-semibold">{active.intro}</p>
                  <Link href={active.all} className="btn-base mt-auto h-10 self-start bg-royal px-4 text-[14px] font-medium text-white hover:bg-[#0f37c4]">Explore all <ArrowRight size={16} /></Link>
                </div>
                <ul className={cn("grid content-start gap-x-2 gap-y-1 py-3", active.links.length > 12 ? "grid-cols-3" : "grid-cols-2")}>
                  {active.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} prefetch={false} className="group flex items-start gap-3 rounded-xl p-2 transition-colors hover:bg-ice">
                        <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-royal/8 text-royal transition-colors group-hover:bg-royal group-hover:text-white"><LinkIcon href={l.href} /></span>
                        <span className="min-w-0">
                          <span className="block text-[14px] leading-5 font-semibold">{l.title}</span>
                          {l.text && <span className="line-clamp-1 text-[12px] leading-[18px] text-muted">{l.text}</span>}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="on-dark my-3 flex min-h-[300px] flex-col rounded-lg bg-linear-to-b from-royal-deep to-[#0b1f6b] p-5 text-white shadow-[0_16px_32px_rgb(23_70_234/0.2)]">
                  <span className="grid size-11 place-items-center rounded-[10px] bg-white/15"><CalendarDays size={20} strokeWidth={1.75} /></span>
                  <p className="mt-4 text-[18px] leading-[1.3] font-semibold">Good things start with a conversation.</p>
                  <p className="mt-2 text-[12px] leading-[1.6] text-white/75">Tell us where you want to go. We’ll help you work out what to build, what to connect, and where to begin.</p>
                  <Link href="/contact/" data-track="cta_click" className="btn-base mt-auto h-10 border border-white/50 text-[14px] font-medium hover:bg-white hover:text-royal">Talk to our team <ArrowUpRight size={11} /></Link>
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {drawer && (
          <m.div
            id="drawer"
            initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.22 }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-105px)] overflow-y-auto overscroll-contain bg-white nav:hidden"
          >
            <nav aria-label="Mobile navigation" className="container-x pt-2 pb-10">
              {nav.map((item) => isGroup(item) ? (
                <div key={item.label} className="border-b border-line">
                  <button type="button" aria-expanded={section === item.label} onClick={() => setSection(section === item.label ? null : item.label)} className="flex w-full items-center justify-between py-4 text-[17px] font-semibold">
                    {item.label}<ChevronDown size={18} className={cn("transition-transform", section === item.label && "rotate-180 text-royal")} />
                  </button>
                  {section === item.label && (
                    <ul className="pb-4">
                      {[...item.links, { href: item.all, title: `Explore all ${item.label.toLowerCase()}`, text: "" }].map((l, i) => (
                        <li key={l.href + i}><Link href={l.href} prefetch={false} onClick={() => setDrawer(false)} className={cn("flex items-center gap-3 py-2 text-[15px]", i < item.links.length ? "font-medium" : "font-semibold text-royal")}>
                          {i < item.links.length && <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-royal/8 text-royal"><LinkIcon href={l.href} size={16} /></span>}{l.title}
                        </Link></li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <Link key={item.label} href={item.href!} onClick={() => setDrawer(false)} className="block border-b border-line py-4 text-[17px] font-semibold">{item.label}</Link>
              ))}
              <Link href="/contact/" onClick={() => setDrawer(false)} className="btn-base mt-6 h-12 w-full bg-royal text-[16px] font-semibold text-white">Let’s talk</Link>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
    </LazyMotion>
  );
}
