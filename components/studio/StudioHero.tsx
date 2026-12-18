import { ArrowDown, Play } from "lucide-react";
import { Pill } from "@/components/ui/primitives";
import { thumb, WORKS } from "./data";

const COLUMNS = [0, 1, 2].map((c) => WORKS.filter((_, i) => i % 5 === c).slice(0, 7));
const MADE = [["Non-AI design", "bg-white"], ["Videography & editing", "bg-white"], ["AI video & design", "bg-brand-soft"]];

export function StudioHero() {
  return (
    <section data-section="hero" className="on-dark relative overflow-hidden bg-night bg-[radial-gradient(45%_80%_at_100%_0%,rgb(237_28_36/0.5),transparent)] text-white">
      <div className="container-x grid lg:min-h-[600px] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
        <div className="self-center py-12 md:py-20">
          <Pill dark>Velozity Global Studio</Pill>
          <h1 className="type-hero mt-5">Design that <span className="text-brand-soft">moves</span> at the speed of culture.</h1>
          <p className="type-lead mt-5 max-w-[560px] text-white/80">Design and videography crafted by hand, AI video and visuals made with the latest models, and usually a mix of both. Scroll-stopping posts, product ads and video ads for brands that move fast.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#work" data-track="cta_click" className="btn-base h-12 bg-white px-7 text-[16px] font-semibold text-brand hover:bg-blush">Explore the work <ArrowDown size={16} /></a>
            <a href="#ai-video" data-track="cta_click" className="btn-base h-12 border border-white/60 px-7 text-[16px] font-semibold text-white hover:bg-white hover:text-brand">Watch AI videos <Play size={13} fill="currentColor" /></a>
          </div>
          <ul aria-label="What we make" className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-white/80">
            {MADE.map(([name, dot]) => <li key={name} className="flex items-center gap-2"><i className={`size-2 rounded-full ${dot}`} />{name}</li>)}
          </ul>
        </div>
        <div aria-hidden="true" className="relative -mx-4 h-[300px] [mask-image:linear-gradient(transparent,#000_14%,#000_86%,transparent)] sm:mx-0 lg:h-auto">
          <div className="absolute inset-0 grid grid-cols-3 gap-3 overflow-hidden md:gap-4">
            {COLUMNS.map((items, c) => (
              <div key={c} className="wall-column" style={{ animationDuration: `${60 + c * 14}s`, animationDirection: c === 1 ? "reverse" : undefined }}>
                {[...items, ...items].map((w, i) => <img key={i} src={thumb(w)} alt="" width={w.w} height={w.h} loading={i < 3 ? "eager" : "lazy"} decoding="async" className="mb-3 h-auto w-full rounded-xl md:mb-4 md:rounded-2xl" />)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
