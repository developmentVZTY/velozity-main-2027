import { Button } from "./primitives";

export function ClosingCta() {
  return (
    <section data-section="contact" className="bg-white pb-12 md:pb-20">
      <div className="container-x">
        <div className="cta-surface on-dark rounded-[28px] px-5 py-14 text-center text-white md:rounded-[40px] md:py-[88px]" data-reveal>
          <p className="inline-flex min-h-8 items-center rounded-full border border-white/25 bg-white/12 px-5 py-1 text-[13px] font-bold uppercase md:text-[14px]">A conversation is a good place to start</p>
          <h2 className="mx-auto mt-5 max-w-[760px] text-[24px] leading-[1.2] font-bold tracking-[-0.025em] md:text-[32px]">Your next big idea. Let’s make it work.</h2>
          <p className="mx-auto mt-4 max-w-[640px] text-[15px] leading-[1.75] text-white/85 md:text-[18px]">Tell us what could work better. We’ll help you find the intelligent way forward.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/contact/" variant="whiteBlue" size="lg" arrow>Talk to our team</Button>
            <Button href="/inquiry/" variant="ghost" size="lg">Send a project brief</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
