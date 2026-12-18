import { Button, Pill } from "@/components/ui/primitives";

// Left half of the fan; the right half is its mirror image.
const panels = [
  "M8 74 Q8 52 30 59 L340 150 V345 H8 Z",
  "M196 26 Q196 4 214 12 L520 168 V345 H196 Z",
  "M234 48 Q234 26 252 35 L556 196 V345 H234 Z",
  "M566 10 Q568 -6 576 10 L603 130 V345 H566 Z",
];

export function IntelligenceBanner() {
  return (
    <section data-section="connected-intelligence" className="bg-white pb-12 md:pb-20">
      <div className="container-x">
        <div className="on-dark relative flex min-h-[600px] flex-col items-center overflow-hidden rounded-[28px] bg-black px-5 pt-12 text-center text-white md:min-h-[620px] md:rounded-[50px] md:px-20 md:pt-20" data-reveal>
          <Pill dark className="relative z-10">Connected intelligence</Pill>
          <h2 className="relative z-10 mt-6 max-w-[640px] text-[24px] leading-[1.15] font-semibold md:text-[32px]">AI touches every part of your business. Bring it all together.</h2>
          <p className="relative z-10 mt-5 max-w-[620px] text-[14px] leading-[1.6] text-white/70 md:text-[16px]">From customer conversations to internal decisions, connect the information and workflows that keep your business moving.</p>
          <svg className="absolute bottom-0 left-1/2 h-[210px] w-[784px] -translate-x-1/2 md:h-[330px] md:w-full" viewBox="0 0 1232 330" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <defs>
              <linearGradient id="pane" x1="0" x2="1"><stop stopColor="#feeeee" /><stop offset=".16" stopColor="#ff6b70" /><stop offset=".5" stopColor="#f7454c" /><stop offset="1" stopColor="#ed1c24" /></linearGradient>
              <linearGradient id="floor" x1="0" x2="0" y1="0" y2="1"><stop offset=".7" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".22" /></linearGradient>
              <filter id="soft"><feGaussianBlur stdDeviation="46" /></filter>
            </defs>
            <ellipse cx="616" cy="330" rx="420" ry="90" fill="#ed1c24" opacity=".55" filter="url(#soft)" />
            {["", "translate(1232 0) scale(-1 1)"].map((t) => (
              <g key={t} transform={t}>{panels.map((d, i) => <path key={d} d={d} fill="url(#pane)" opacity={[0.8, 0.45, 0.92, 0.9][i]} className="[animation:pane_7s_ease-in-out_infinite_alternate]" style={{ animationDelay: `${i * -1.6}s` }} />)}</g>
            ))}
            <rect width="1232" height="330" fill="url(#floor)" />
          </svg>
          <div className="relative z-10 mt-auto pb-12 md:pb-24"><Button href="/solutions/" variant="whiteBrand" arrow className="rounded-[10px] px-7">Explore our solutions</Button></div>
        </div>
      </div>
    </section>
  );
}
