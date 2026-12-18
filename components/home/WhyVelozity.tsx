import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/primitives";

const services = [
  ["AI strategy & consulting", "/services/ai-strategy/", "Turn a broad AI ambition into a focused investment decision."],
  ["Custom AI development", "/services/custom-ai-development/", "Build an assistant, an intelligent application, or a network of agents around your own data and workflows."],
  ["Intelligent automation", "/services/ai-automation/", "Connect documents, decisions, and business systems into workflows that move forward with less manual coordination."],
  ["Product design & engineering", "/services/product-engineering/", "Create intuitive digital products with the design and engineering depth to carry them into everyday use."],
  ["Data engineering & analytics", "/services/data-engineering/", "Bring scattered business information into reliable pipelines, accessible knowledge, and useful analytics."],
  ["Cloud transformation", "/services/cloud-transformation/", "Modernize applications and infrastructure so new AI workloads can run alongside your existing systems."],
  ["Security & AI governance", "/services/ai-governance/", "Design the access, validation, and review controls that help teams use AI responsibly."],
  ["Managed AI operations", "/services/managed-ai-operations/", "Monitor behavior, manage model changes, and improve AI performance as real edge cases arrive."],
];

export function WhyVelozity() {
  return (
    <section data-section="why" className="on-dark bg-royal text-white">
      <div className="container-x section-y md:pb-28">
        <SectionHeading label="Why Velozity" title="The whole journey. One engineering partner." tone="blue" />
        <ul className="mt-9 grid grid-cols-2 gap-3 md:mt-16 md:gap-6 lg:grid-cols-4">
          {services.map(([title, href, text], i) => (
            <li key={href} data-reveal style={{ "--reveal-delay": `${(i % 4) * 80}ms` } as React.CSSProperties}>
              <Link href={href} className="block h-full rounded-2xl bg-white/10 p-5 transition-colors duration-300 hover:bg-white/[0.18] md:min-h-[274px] md:rounded-3xl md:p-8">
                <span className="text-[18px] leading-[1.2] font-semibold text-white/90 md:text-[24px]">/0{i + 1}</span>
                <h3 className="mt-4 max-w-[190px] text-[14px] leading-[1.25] font-bold md:mt-8 md:text-[18px] md:leading-[1.2] md:font-medium">{title}</h3>
                <p className="mt-2 text-[12px] leading-[1.6] text-white/85 md:mt-4 md:text-[14px]">{text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <figure className="border-t border-white/20 px-4 py-12 text-center md:py-20" data-reveal>
        <blockquote className="mx-auto max-w-[1000px] text-[15px] leading-[1.7] text-white/90 md:text-[18px] md:leading-[1.6]">We bring strategy, design, and engineering together to build AI products, automate workflows, and connect the systems your business depends on.</blockquote>
        <figcaption className="mt-8 flex flex-wrap items-center justify-center gap-2.5 text-[16px]">
          <span className="grid size-11 place-items-center rounded-full bg-white"><Image src="/assets/img/logo-mark-64.webp" alt="" width={64} height={64} className="size-6 object-contain" /></span>
          Velozity Global Solutions
          <span className="rounded-full bg-white/15 px-3 py-1.5 text-[10.4px] leading-none font-semibold uppercase">Your AI & engineering partner</span>
        </figcaption>
      </figure>
    </section>
  );
}
