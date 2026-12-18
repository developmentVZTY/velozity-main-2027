import { Button, Pill } from "@/components/ui/primitives";
import { BookPages } from "./BookPages";

export function IntelligenceBanner() {
  return (
    <section data-section="connected-intelligence" className="bg-white pb-12 md:pb-20">
      <div className="container-x">
        <div className="on-dark relative flex min-h-[600px] flex-col items-center overflow-hidden rounded-[28px] bg-black px-5 pt-12 text-center text-white md:min-h-[620px] md:rounded-[50px] md:px-20 md:pt-20" data-reveal>
          <Pill dark className="relative z-10">Connected intelligence</Pill>
          <h2 className="relative z-10 mt-6 max-w-[640px] text-[24px] leading-[1.15] font-semibold md:text-[32px]">AI touches every part of your business. Bring it all together.</h2>
          <p className="relative z-10 mt-5 max-w-[620px] text-[14px] leading-[1.6] text-white/70 md:text-[16px]">From customer conversations to internal decisions, connect the information and workflows that keep your business moving.</p>
          <BookPages />
          <div className="relative z-10 mt-auto pb-12 md:pb-24"><Button href="/solutions/" variant="whiteBrand" arrow className="rounded-[10px] px-7">Explore our solutions</Button></div>
        </div>
      </div>
    </section>
  );
}
