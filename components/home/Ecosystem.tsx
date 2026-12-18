import Image from "next/image";
import { Button, SectionHeading } from "@/components/ui/primitives";

const photos = [
  ["/assets/img/about/logo-wall-1400.webp", "Illuminated Velozity logo on the living green wall at the office entrance", "Design. Engineering. Intelligence."],
  ["/assets/img/about/coding-1000.webp", "Engineers at their workstations reviewing code on large monitors", "Engineering at work"],
];
const platforms: [string, string, number, number, number][] = [
  ["aws", "AWS", 54, 32, 34], ["anthropic", "Anthropic", 179, 20, 18], ["openai", "OpenAI", 118, 32, 32],
  ["elevenlabs", "ElevenLabs", 186, 24, 20], ["nvidea", "NVIDIA", 175, 32, 30], ["mongo", "MongoDB", 127, 32, 32],
];
const tools = [["zapier", "Zapier"], ["n8n", "n8n"], ["shopify", "Shopify"], ["wordpress", "WordPress"], ["pipedrive", "Pipedrive"], ["webflow", "Webflow"], ["framer", "Framer"], ["typeform", "Typeform"], ["jotform", "Jotform"], ["attio", "Attio"], ["gravity-forms", "Gravity Forms"]];

export function Ecosystem() {
  return (
    <section data-section="ecosystem" className="section-y overflow-hidden bg-white">
      <div className="container-inset">
        <SectionHeading label="Technology ecosystem" title="The right tools. A connected architecture." text="We select and connect technologies around the needs of your project, with attention to ownership, access, and long-term operation." />
        <ul className="mt-8 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-6">
          {photos.map(([src, alt, caption], i) => (
            <li key={src} className="overflow-hidden rounded-2xl bg-ice" data-reveal style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}>
              <Image src={src} alt={alt} width={1000} height={667} loading="lazy" className="h-[230px] w-full object-cover md:h-[386px]" />
              <p className="grid min-h-[54px] place-items-center px-3 text-center text-[12px] font-semibold tracking-[0.05em] uppercase md:text-[14px]">{caption}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto mt-10 max-w-[1440px] space-y-8 md:mt-14 md:space-y-10">
        <div className="marquee fade-x [--marquee-duration:34s]" tabIndex={0} role="group" aria-label="Platforms">
          <ul className="marquee-track items-center" aria-label="Platforms we build with">
            {[0, 1, 2, 3].flatMap((c) => platforms.map(([f, name, w, h, shown]) => (
              <li key={c + f} className="px-8 md:px-11" aria-hidden={c > 0 || undefined}><Image src={`/assets/partners/${f}.svg`} alt={c ? "" : name} width={w} height={h} style={{ height: shown }} className="w-auto max-w-none brightness-0" /></li>
            )))}
          </ul>
        </div>
        <div className="marquee marquee-reverse fade-x [--marquee-duration:52s]" tabIndex={0} role="group" aria-label="Tools">
          <ul className="marquee-track items-center" aria-label="Tools we connect">
            {[...tools, ...tools].map(([f, name], i) => (
              <li key={i} className="mr-4 flex h-14 items-center gap-3 rounded-2xl bg-ice px-5 text-[15px] font-semibold" aria-hidden={i >= tools.length || undefined}><Image src={`/assets/ecosystem/${f}.webp`} alt="" width={28} height={28} loading="lazy" className="size-7 object-contain" />{name}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-x mt-10 flex flex-col items-center gap-5 text-center md:mt-12">
        <p className="max-w-[560px] text-[13px] leading-[1.6] text-muted">Technology capabilities are described without claiming vendor partnership status or certifications.</p>
        <Button href="/technology/" variant="outline" arrow>Explore our technology</Button>
      </div>
    </section>
  );
}
