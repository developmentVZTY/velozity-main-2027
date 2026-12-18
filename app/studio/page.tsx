import type { Metadata } from "next";
import { Check } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { BriefForm } from "@/components/studio/BriefForm";
import { INDUSTRIES } from "@/components/studio/data";
import { StudioHero } from "@/components/studio/StudioHero";
import { VideoGallery } from "@/components/studio/VideoGallery";
import { Viewer } from "@/components/studio/Viewer";
import { WorkGallery } from "@/components/studio/WorkGallery";
import { Button, Pill, SectionHeading } from "@/components/ui/primitives";
import { getPage, metadataFor } from "@/lib/content";

const page = getPage(["studio"]);
export const metadata: Metadata = metadataFor(page);

const RANGE = ["AI video ads", "Videography", "Non-AI design", ...Object.values(INDUSTRIES), "AI product films", "Carousels", "Product renders"];

const WAYS = [
  { tag: "Non-AI", title: "Human-crafted design & videography", text: "Designers, photographers and editors doing the craft by hand when your brand needs a real shoot, precise typography or a system built to last.", items: ["Brand identity & guidelines", "Social, print & packaging design", "Product photography & videography", "Video editing & motion graphics"] },
  { tag: "AI", title: "AI video & design", text: "Generative production when you need volume, speed or a shot no camera could get, always directed, edited and finished by our team.", items: ["AI video ads for paid social & GTM", "AI product films & CGI-style renders", "AI UGC & avatar ads", "AI image generation & key visuals"] },
];

const SERVICES = [
  { name: "AI Video Ads", tag: "AI", text: "Product films, UGC-style avatar ads and launch videos generated and edited for paid social and GTM campaigns.", where: "Meta · TikTok · LinkedIn · YouTube", image: "video/posters/sprite-kraken-product-film" },
  { name: "Videography & Editing", tag: "Non-AI", text: "Product shoots, reels and edits, from raw footage to platform-ready cuts with motion graphics.", where: "Shoots · Reels · Motion", image: "video/posters/sony-alpha-camera-reveal" },
  { name: "Social Media Design", tag: "AI + Non-AI", text: "Feeds, stories and single posts designed to stop the scroll and keep people reading.", where: "Instagram · LinkedIn · Stories", image: "work/thumb/emerald-noir-01" },
  { name: "Carousels & Content Systems", tag: "Non-AI", text: "Multi-slide education series built on templates your team can keep publishing.", where: "Carousels · Templates · Series", image: "work/thumb/athletic-pulse-11" },
  { name: "Product & Ad Creatives", tag: "AI + Non-AI", text: "Hero renders, launch posters and marketplace cards that make a product feel premium.", where: "Skincare · Fragrance · Gear", image: "work/thumb/sunlit-skincare-02" },
  { name: "Brand Identity", tag: "Non-AI", text: "Logos, merch, swing tags and guidelines that give a brand one consistent look.", where: "Logo · Merch · Guidelines", image: "work/thumb/athletic-pulse-01" },
  { name: "Campaign Art Direction", tag: "AI + Non-AI", text: "Cinematic key visuals and copy-led concepts for launches, offers and seasonal drops.", where: "Launches · Black Friday · Ads", image: "work/thumb/ember-campaigns-01" },
];

const PROCESS = [
  ["Discover", "We learn your audience, competitors and what \"on-brand\" really means for you, then agree on goals and formats."],
  ["Direct", "Moodboards, colour stories and scripts, so the creative direction is locked before production starts."],
  ["Design", "Posts, carousels, product renders and campaign key visuals, reviewed in short, focused feedback rounds."],
  ["Deliver", "Platform-ready exports for every placement, plus editable source files and templates your team can reuse."],
];

export default function StudioPage() {
  return (
    <>
      <JsonLd data={page.jsonLd} />
      <StudioHero />

      <div aria-hidden="true" className="marquee bg-royal py-4 text-white" style={{ ["--marquee-duration" as string]: "60s" }}>
        <div className="marquee-track">
          {[...RANGE, ...RANGE].map((name, i) => <span key={i} className="flex items-center gap-8 pr-8 text-[15px] font-medium md:text-[17px]">{name}<i className="size-1.5 rounded-full bg-white/50" /></span>)}
        </div>
      </div>

      <section data-section="how-we-create" className="section-y bg-white">
        <div className="container-x">
          <SectionHeading label="How we create" title="Made by hand. Made with AI. Usually both." />
          <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-6">
            {WAYS.map((w) => (
              <article key={w.tag} data-reveal className="rounded-[24px] bg-ice p-6 md:p-10">
                <span className="rounded-full bg-royal px-4 py-1.5 text-[13px] font-semibold text-white">{w.tag}</span>
                <h3 className="mt-6 text-[20px] leading-[1.3] font-semibold md:text-[24px]">{w.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-slate md:text-[16px]">{w.text}</p>
                <ul className="mt-6 grid gap-3 border-t border-line pt-6">
                  {w.items.map((item) => <li key={item} className="flex items-start gap-3 text-[15px] font-medium"><Check size={18} className="mt-0.5 shrink-0 text-royal" aria-hidden="true" />{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="ai-video" data-section="ai-video" className="section-y bg-sky">
        <div className="container-x">
          <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16" data-reveal>
            <div>
              <Pill>GTM Maxxing · AI video ads</Pill>
              <h2 className="type-section mt-5 text-ink">Nobody picks up in 2027. Everybody watches.</h2>
            </div>
            <div>
              <p className="text-[15px] leading-[1.65] text-slate md:text-[16px]">Cold calls get ignored. Video gets watched, shared and remembered. We make AI product films, UGC-style ads and launch videos that carry your go-to-market for you, cut for every feed your buyers scroll.</p>
              <Button href="#contact" className="mt-5" arrow>Plan my AI video ads</Button>
            </div>
          </div>
          <VideoGallery />
        </div>
      </section>

      <section id="work" data-section="work" className="section-y bg-white">
        <div className="container-x">
          <SectionHeading label="Archive" title="The work, sorted." text="Non-AI design work, grouped by brand. Series cards play on their own." />
          <WorkGallery />
        </div>
      </section>

      <section id="services" data-section="services" className="section-y bg-ice">
        <div className="container-x">
          <SectionHeading label="What we do" title="Built for feeds, shelves and screens." />
          <ol className="mt-8 grid gap-3 md:mt-12">
            {SERVICES.map((s, i) => (
              <li key={s.name} data-reveal className="group grid grid-cols-[72px_minmax(0,1fr)] items-center gap-x-4 gap-y-3 rounded-[20px] border border-line bg-white p-4 transition-colors duration-300 hover:border-royal hover:bg-royal hover:text-white md:grid-cols-[96px_minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-x-8 md:p-5">
                <img src={`/studio/assets/${s.image}.webp`} alt="" width={96} height={96} loading="lazy" className="aspect-square w-full rounded-xl object-cover" />
                <div>
                  <span className="text-[13px] font-semibold text-royal transition-colors duration-300 group-hover:text-white/85">{String(i + 1).padStart(2, "0")} · {s.tag}</span>
                  <h3 className="mt-1 text-[18px] leading-[1.3] font-semibold md:text-[22px]">{s.name}</h3>
                </div>
                <div className="col-span-2 md:col-span-1">
                  <p className="text-[15px] leading-[1.6] text-slate transition-colors duration-300 group-hover:text-white/90">{s.text}</p>
                  <p className="mt-2 text-[13px] font-medium text-muted transition-colors duration-300 group-hover:text-white/80">{s.where}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="process" data-section="process" className="on-dark section-y bg-coal text-white">
        <div className="container-x">
          <SectionHeading label="How it works" title="Fast doesn’t mean rushed." tone="dark" />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-12 md:gap-6 lg:grid-cols-4">
            {PROCESS.map(([name, text], i) => (
              <li key={name} data-reveal className="rounded-[24px] bg-white/8 p-6 transition-colors duration-300 hover:bg-royal md:p-8">
                <span className="text-[14px] font-semibold text-white/75">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-8 text-[20px] font-semibold md:text-[22px]">{name}</h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-white/80">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact" data-section="contact" className="section-y bg-linear-to-b from-[#f3f6ff] to-white">
        <div className="container-x grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] lg:gap-18">
          <div data-reveal>
            <Pill>Start a project</Pill>
            <h2 className="type-hero mt-5">Got a brand that needs to <span className="text-royal">move?</span></h2>
            <p className="type-lead mt-5 max-w-[480px] text-muted">Tell us what you’re launching. We reply within one business day with ideas, a timeline and a quote.</p>
          </div>
          <BriefForm source="Website contact form" />
        </div>
      </section>
      <Viewer />
    </>
  );
}
