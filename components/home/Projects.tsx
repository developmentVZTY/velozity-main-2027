import Image from "next/image";
import Link from "next/link";
import { sized } from "@/lib/images";
import { Button, SectionHeading } from "@/components/ui/primitives";

const projects = [
  { href: "/case-studies/kmf-nandini/", sector: "Government & Co-operatives", flag: "🇮🇳", place: "Karnataka, India", title: "We build and run the digital platform behind KMF Nandini", tags: ["Bilingual website", "Strapi CMS", "KMF-MIS platform"], photo: "/media/milk-factory.webp", logo: "/assets/clients/nandini.webp" },
  { href: "/case-studies/jewelcrm-retail-chain/", sector: "Retail - Jewellery", flag: "🇮🇳", place: "India", title: "How a jewellery retail chain increased repeat sales by 40% with JewelCRM", tags: ["JewelCRM", "WhatsApp Business API", "PostgreSQL"], screen: "/products/jewelcrm/jewelcrm-dashboard-hero.webp", badge: "JewelCRM" },
  { href: "/case-studies/ai-receptionist-healthcare/", sector: "Healthcare", flag: "🇦🇪", place: "UAE", title: "How a multi-specialty clinic reduced missed appointments by 55% with AI Receptionist", tags: ["AI Receptionist", "Twilio", "OpenAI"], screen: "/products/ai-receptionist/ai-receptionist-dashboard-hero.webp", badge: "AI Receptionist" },
  { href: "/case-studies/construction-project-automation/", sector: "Construction", flag: "🇮🇳", place: "India", title: "How a construction firm cut estimation time by 70% with QuotationBox and SiteTrack", tags: ["QuotationBox", "SiteTrack", "React Native"], screen: "/products/quotationbox/quotationbox-dashboard-hero.webp", badge: "QuotationBox" },
];
const stages = ["", "from-[#700a0e] to-[#ed1c24]", "from-[#2c2c2c] to-[#ff6b70]", "from-[#070707] to-[#ed1c24]"];

export function Projects() {
  return (
    <section data-section="projects" className="section-y bg-white">
      <div className="container-wide">
        <SectionHeading label="Case studies" title="Real projects. Measurable results." text="See how businesses use our products and services to solve real problems." />
        <ul className="mt-8 grid gap-6 md:mt-14 md:grid-cols-2 lg:gap-8">
          {projects.map((p, i) => (
            <li key={p.href} data-reveal style={{ "--reveal-delay": `${(i % 2) * 100}ms` } as React.CSSProperties}>
              <Link href={p.href} className="card-hover group flex h-full flex-col overflow-hidden rounded-[20px] bg-mist md:rounded-3xl">
                <span className={`relative block h-[240px] overflow-hidden md:h-[300px] lg:h-[390px] ${p.screen ? `bg-linear-to-br ${stages[i]}` : ""}`}>
                  {p.photo
                    ? <Image src={sized(p.photo, 1400)} alt="" fill sizes="624px" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                    : <Image src={sized(p.screen!, 1400)} alt={`${p.badge} dashboard`} width={1586} height={992} loading="lazy" className="absolute top-[17%] left-[9%] w-[108%] max-w-none rounded-xl shadow-[0_30px_70px_rgb(0_0_0/0.45)] ring-1 ring-white/20 transition-transform duration-700 group-hover:-translate-y-1.5 group-hover:scale-[1.01]" />}
                  {p.logo
                    ? <span className="absolute top-4 right-4 grid h-14 place-items-center rounded-lg bg-white px-3"><Image src={sized(p.logo, 240)} alt="Nandini logo" width={1278} height={1010} className="h-9 w-auto" /></span>
                    : <span className="absolute top-4 right-4 rounded-lg border border-white/30 bg-black/45 px-3 py-1.5 text-[12px] font-semibold text-white uppercase">{p.badge}</span>}
                </span>
                <span className="flex flex-1 flex-col p-5 md:p-6">
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] font-semibold md:text-[16px]">{p.sector}<span className="h-4 w-px bg-[#dadada]" aria-hidden="true" /><span className="text-slate"><span aria-hidden="true">{p.flag}&ensp;</span>{p.place}</span></span>
                  <h3 className="mt-3 text-[20px] leading-[1.35] font-semibold tracking-[-0.015em] transition-colors group-hover:text-brand md:text-[24px]">{p.title}</h3>
                  <span className="mt-auto flex flex-wrap gap-2 pt-5">
                    {p.tags.map((t) => <span key={t} className="inline-flex h-8 items-center rounded-[10px] border border-black/10 bg-white px-3.5 text-[12px] font-medium text-[#707070] md:text-[13px]">{t}</span>)}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex justify-center md:mt-12"><Button href="/case-studies/" variant="outline" arrow className="px-8">See all case studies</Button></div>
      </div>
    </section>
  );
}
