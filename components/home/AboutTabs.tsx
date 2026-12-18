"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Boxes, BriefcaseBusiness, CalendarHeart, Cloud, CodeXml, Layers, MapPin, PenTool, Sparkles, Sprout, UsersRound, Workflow } from "lucide-react";
import { cn } from "@/lib/cn";
import { useInView, useTicker } from "@/lib/hooks";
import { Button, Pill } from "@/components/ui/primitives";

const TAB_MS = 6000;
const tabs = [
  {
    name: "Who we are", text: "Velozity began as a software development and design house, building digital products for businesses across industries.",
    img: ["/assets/img/about/team-hero-1600.webp", "The Velozity Global team in front of the Velozity logo wall"],
    items: [[CodeXml, "Software roots", "Clean architecture, thoughtful design, and systems that your team can actually own and operate."], [Boxes, "What we build", "Custom AI products, voice agents, agentic workflows, enterprise knowledge systems, and cloud infrastructure."], [Layers, "One delivery", "A connected delivery, not a handoff between vendors."]],
  },
  {
    name: "What we bring", text: "The disciplines around AI, brought together by one engineering partner.",
    img: ["/assets/img/about/coding-1000.webp", "Engineers at their workstations reviewing code on large monitors"],
    items: [[Sparkles, "Custom AI development", "Models, agents, and AI products designed around your data, your workflows, and your users."], [Workflow, "Intelligent automation", "Agentic workflows that handle the repetitive, route the complex, and keep your team in control."], [Cloud, "Cloud & infrastructure", "AWS architecture, deployment pipelines, and the operating environment your AI needs to scale."]],
  },
  {
    name: "Life at Velozity", text: "Engineers, designers and AI specialists working side by side.",
    img: ["/assets/img/about/planning-1000.webp", "A project team planning a build together around a whiteboard in the meeting room"],
    items: [[MapPin, "Remote-friendly", "Work from anywhere in India."], [Sprout, "Growth culture", "Conference budgets and mentorship."], [CalendarHeart, "Quarterly meetups", "Team retreats to connect in person."]],
  },
  {
    name: "Join the team", text: "We are hiring builders. You will work on live client projects from your first month.",
    img: ["/assets/img/about/team-formal-1400.webp", "The Velozity Global team together at the office entrance"],
    items: [[CodeXml, "Engineering", "Full Stack Engineer, AI / ML Engineer, Cloud & DevOps Engineer."], [PenTool, "Design", "Product Designer."], [UsersRound, "Business & customers", "Business Development Manager, Customer Success Manager."]],
  },
] as const;

export function AboutTabs() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);
  useTicker(() => setI((n) => (n + 1) % tabs.length), TAB_MS, inView && !held);
  const tab = tabs[i];

  return (
    <section data-section="about" className="on-dark bg-coal py-14 text-white md:py-[120px]">
      <div className="container-inset">
        <div className="grid gap-6 md:grid-cols-2 md:items-end" data-reveal>
          <div>
            <Pill>About Velozity</Pill>
            <h2 className="type-section mt-6 max-w-[420px] md:mt-8">Started with software. Evolved with AI.</h2>
          </div>
          <div>
            <p className="max-w-[560px] text-[14px] leading-[1.6] text-white/90 md:text-[16px]">When AI matured enough to solve real operational problems, we brought that engineering discipline to a new frontier. The software roots remain: clean architecture, thoughtful design, and systems that your team can actually own and operate.</p>
            <div className="mt-5 flex flex-wrap gap-3"><Button href="/about/" variant="white" arrow>About Velozity</Button><Button href="/careers/" variant="ghost" className="border-white/30 hover:text-ink"><BriefcaseBusiness size={15} />See open positions</Button></div>
          </div>
        </div>

        <div ref={ref} className="mt-10 grid gap-8 md:mt-20 lg:grid-cols-[294px_6px_1fr] lg:gap-5" onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}>
          <div role="tablist" aria-label="About Velozity" aria-orientation="vertical" className="flex flex-col justify-between gap-5">
            {tabs.map((t, n) => (
              <button key={t.name} type="button" role="tab" id={`about-tab-${n}`} aria-controls="about-panel" aria-selected={n === i} onClick={() => { setI(n); setHeld(true); }} className={cn("grid grid-cols-[32px_1fr] gap-x-4 text-left transition-opacity", n !== i && "opacity-60 hover:opacity-100")}>
                <span className={cn("grid size-8 place-items-center rounded-full text-[18px] font-semibold", n === i ? "bg-brand" : "bg-[#3f3f3f]")}>{n + 1}</span>
                <span className="text-[18px] leading-8 font-semibold md:text-[20px]">{t.name}</span>
                {n === i && <span className="fade-up col-start-2 mt-2 text-[14px] leading-[1.7] text-[#c9c9c9] md:text-[16px]">{t.text}</span>}
              </button>
            ))}
          </div>
          <span className="relative hidden overflow-hidden rounded-full bg-[#3f3f3f] lg:block" aria-hidden="true"><span className="absolute inset-x-0 h-1/4 rounded-full bg-brand transition-[top] duration-500" style={{ top: `${i * 25}%` }} /></span>
          <div role="tabpanel" id="about-panel" aria-labelledby={`about-tab-${i}`} className="grid gap-6 rounded-3xl bg-[#3a3a3a] p-4 md:grid-cols-[338px_1fr]">
            <Image key={tab.img[0]} src={tab.img[0]} alt={tab.img[1]} width={1000} height={667} loading="lazy" className="fade-up h-[240px] w-full rounded-2xl object-cover md:h-[430px]" />
            <ul key={tab.name} className="flex flex-col justify-center gap-7 py-2 md:pr-5">
              {tab.items.map(([Icon, title, text], n) => (
                <li key={title} className="fade-up flex gap-4" style={{ "--d": `${n * 110}ms` } as React.CSSProperties}>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#4d4d4d]"><Icon size={18} strokeWidth={1.75} aria-hidden="true" /></span>
                  <div><h3 className="text-[16px] leading-[1.4] font-semibold md:text-[18px]">{title}</h3><p className="mt-1 text-[14px] leading-[1.6] text-[#d8d8d8]">{text}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
