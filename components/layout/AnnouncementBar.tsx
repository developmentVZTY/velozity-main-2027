import Link from "next/link";

export function AnnouncementBar() {
  return (
    <div className="on-dark relative flex h-10 items-center justify-center overflow-hidden bg-royal px-4 text-white">
      <svg className="absolute inset-y-0 -left-40 h-full w-[calc(100%+320px)] animate-[ribbon_14s_ease-in-out_infinite_alternate]" viewBox="0 0 1760 40" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="rb" x1="0" x2="1"><stop stopColor="#c9c4ff" stopOpacity=".5" /><stop offset=".6" stopColor="#8fa9ff" stopOpacity=".22" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        {[0, 190, 330, 640, 930, 1090, 1400].map((x, i) => (
          <path key={x} d={`M${x} 40 C ${x + 40} 22, ${x + 100} 8, ${x + 170} 0 H ${x + 420} C ${x + 340} 8, ${x + 270} 20, ${x + 230} 40 Z`} fill="url(#rb)" opacity={i % 2 ? 0.7 : 1} />
        ))}
      </svg>
      <p className="relative truncate text-[12px] font-medium sm:text-[13px]">
        AI-powered hardware, ready to deploy.<span className="mx-2" aria-hidden="true">→</span>
        <Link href="/hardware/" className="border-b border-white/50 font-bold hover:border-white">
          Explore<span className="hidden sm:inline"> our hardware collection</span>
        </Link>
      </p>
    </div>
  );
}
