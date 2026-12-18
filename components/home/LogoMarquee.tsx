import Image from "next/image";

const logos: [src: string, name: string, w: number, h: number, shown: number][] = [
  ["/assets/img/nandini-256h.webp", "Nandini", 324, 256, 44],
  ["/assets/clients/cure.svg", "Cure", 151, 36, 28],
  ["/assets/img/novatio-52h.webp", "Novatio", 163, 52, 32],
  ["/assets/img/real-dentistry-68h.webp", "Real Dentistry", 79, 68, 44],
  ["/assets/img/vtr-group-60h.webp", "VTR Group", 109, 60, 40],
  ["/assets/clients/aiwo.avif", "Aiwo", 150, 51, 32],
  ["/assets/img/vision-properties-68h.webp", "Vision Properties", 68, 68, 46],
  ["/assets/img/trinity-2-52h.webp", "Trinity Automation", 183, 52, 32],
  ["/assets/img/trinity-1-44h.webp", "Trinity HealthTech", 136, 44, 32],
  ["/assets/img/d4-digital-60h.webp", "D4 Digital Together", 84, 60, 40],
  ["/assets/img/vijaya-hospitals-44h.webp", "Vijaya Group of Hospitals", 218, 44, 30],
  ["/assets/img/dudduel-44h.webp", "Dudduel Co.", 110, 44, 32],
  ["/assets/img/technogym-logo-112h.webp", "Technogym", 414, 112, 26],
  ["/assets/img/vill-44h.webp", "Vill Consulting Group", 198, 44, 28],
];

export function LogoMarquee() {
  return (
    <section data-section="clients" aria-label="Trusted by leading businesses" className="border-y border-line bg-white">
      <div className="container-x flex flex-col items-center gap-2 py-5 md:h-[106px] md:flex-row md:gap-8 md:py-0">
        <p className="shrink-0 text-[14px] leading-[1.4] text-muted md:w-[150px] md:text-[15px]">Trusted by leading businesses</p>
        <span className="hidden h-full w-px bg-line md:block" aria-hidden="true" />
        <div className="marquee fade-x min-w-0 flex-1 self-stretch [--marquee-duration:48s]" tabIndex={0} role="group" aria-label="Client logos">
          <ul className="marquee-track items-center py-3 md:py-0">
            {[...logos, ...logos].map(([src, name, w, h, shown], i) => (
              <li key={i} className="px-6 md:px-8" aria-hidden={i >= logos.length || undefined}>
                <Image src={src} alt={i < logos.length ? `${name} logo` : ""} width={w} height={h} style={{ height: shown }} className="w-auto max-w-none opacity-60 mix-blend-multiply grayscale transition-[opacity,filter] duration-300 hover:opacity-100 hover:grayscale-0" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
