import Image from "next/image";
import { Button } from "@/components/ui/primitives";

export function HardwareBanner() {
  return (
    <section data-section="hardware" className="on-dark relative overflow-hidden bg-night py-12 text-white md:py-20">
      <div className="absolute inset-0 [background:radial-gradient(50%_90%_at_0%_100%,rgb(255_255_255/0.14),transparent),radial-gradient(46%_100%_at_100%_0%,rgb(237_28_36/0.5),transparent)]" aria-hidden="true" />
      <svg className="absolute top-1/2 left-[46%] size-[900px] -translate-x-1/2 -translate-y-1/2 text-white/[0.07]" viewBox="0 0 900 900" fill="none" stroke="currentColor" aria-hidden="true">
        {[90, 150, 210, 270, 330, 390, 449].map((r) => <circle key={r} cx="450" cy="450" r={r} />)}
      </svg>
      <div className="container-x relative grid items-center gap-9 md:grid-cols-[1fr_1fr]">
        <div className="flex items-center justify-center gap-6 lg:gap-9" data-reveal>
          <Image src="/assets/img/logo-light-370.webp" alt="Velozity Global Solutions" width={370} height={104} className="h-auto w-[150px] lg:w-[210px]" />
          <span className="h-16 w-px bg-white/20" aria-hidden="true" />
          <p><span className="block text-[11px] font-bold tracking-[0.16em] text-white/90 uppercase md:text-[13px]">On-premise</span><span className="mt-1 block text-[20px] leading-tight font-semibold tracking-[-0.02em] lg:text-[26px]">AI hardware</span></p>
        </div>
        <div className="text-center md:text-left" data-reveal>
          <h2 className="text-[20px] leading-[1.2] font-bold tracking-[-0.025em] md:text-[30px]">AI-powered hardware, ready to deploy</h2>
          <p className="mx-auto mt-3 max-w-[500px] text-[15px] leading-[1.7] text-white/70 md:mx-0 md:text-[18px] md:leading-[1.75]">Purpose-built devices for your premises. No cloud dependency, no recurring API costs, no complex setup.</p>
          <Button href="/hardware/" variant="white" size="lg" arrow className="mt-6">Explore our hardware</Button>
        </div>
      </div>
    </section>
  );
}
