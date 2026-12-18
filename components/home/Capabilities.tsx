import Link from "next/link";
import { nav, type NavGroup } from "@/lib/site";
import { LinkIcon } from "@/components/ui/icons";
import { Pill } from "@/components/ui/primitives";

const links = (label: string) => (nav.find((g) => g.label === label) as NavGroup).links.map((l) => [l.title, l.href]);
const S = (pairs: [string, string][]) => pairs.map(([t, slug]) => [t, `/services/${slug}/`]);

const rows: { title: string; all: string; items: string[][] }[] = [
  { title: "AI & Automation", all: "/services/", items: S([["AI strategy & consulting", "ai-strategy"], ["Custom AI development", "custom-ai-development"], ["AI agents", "ai-agents"], ["AI chatbots", "ai-chatbot"], ["Intelligent automation", "ai-automation"], ["Business AI automation", "business-ai-automation"], ["Real estate AI agent", "real-estate-ai-agent"], ["Computer vision", "computer-vision"], ["Private AI", "private-ai"], ["Generative Engine Optimization", "geo-optimization"]]) },
  { title: "Software & Product", all: "/services/", items: S([["Product design & engineering", "product-engineering"], ["Software development", "software-development"], ["Web development", "web-development"], ["Mobile apps", "mobile-app-development"], ["SaaS development", "saas-development"], ["MVP development", "mvp-development"], ["ERP", "erp-development"], ["CRM", "crm-development"], ["Ecommerce", "ecommerce-development"], ["Shopify", "shopify-development"], ["UI/UX design", "ui-ux-design"]]) },
  { title: "Data & Cloud", all: "/services/", items: S([["Data engineering & analytics", "data-engineering"], ["Cloud transformation", "cloud-transformation"], ["Cloud & DevOps", "cloud-devops"], ["Legacy modernization", "legacy-modernization"]]) },
  { title: "Security & Operations", all: "/services/", items: S([["Security & AI governance", "ai-governance"], ["Managed AI & ML operations", "managed-ai-operations"], ["Managed cloud operations", "managed-cloud-operations"]]) },
  { title: "AI Solutions", all: "/solutions/", items: links("Solutions") },
  { title: "Industries", all: "/industries/", items: links("Industries") },
];

export function Capabilities() {
  return (
    <section data-section="capabilities" className="section-y bg-white">
      <div className="container-x md:max-w-[1264px]">
        <div data-reveal>
          <Pill>Services & industries</Pill>
          <h2 className="type-section mt-5 font-bold text-ink">Built around the way your business works.</h2>
          <p className="mt-3 text-[14px] leading-[1.6] text-muted md:text-[16px]">From identifying the opportunity to operating the system, we bring the disciplines around AI together.</p>
        </div>
        <div className="mt-6 md:mt-10">
          {rows.map((r) => (
            <div key={r.title} className="grid gap-4 border-b border-line py-6 last:border-0 md:grid-cols-[260px_1fr] md:items-center md:gap-4 md:py-8">
              <h3 className="text-[16px] leading-[1.3] font-bold md:text-[18px]"><Link href={r.all} className="transition-colors hover:text-royal">{r.title}</Link></h3>
              <ul className="flex flex-wrap gap-2 md:gap-3">
                {r.items.map(([title, href]) => (
                  <li key={href}><Link href={href} prefetch={false} className="flex min-h-9 items-center gap-2 rounded-full bg-[#f7f8fa] px-3.5 py-1.5 text-[13px] font-medium transition-colors hover:bg-royal hover:text-white md:px-4 md:text-[16px]"><LinkIcon href={href} size={15} />{title}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
