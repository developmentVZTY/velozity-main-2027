import { Plus } from "lucide-react";
import { Button, SectionHeading } from "@/components/ui/primitives";

// Questions and answers from /faqs/.
const faqs = [
  ["What does Velozity Global do?", "We build AI products, intelligent automation, and the software, data, and cloud systems around them. Our work combines strategy, product design, engineering, and ongoing operations."],
  ["Can you help us decide where AI fits?", "Yes. We start by understanding the work, identifying practical opportunities, and agreeing a focused first use case with clear measures of success."],
  ["Who do you work with?", "We work with businesses and product teams across construction, healthcare, fintech, banking, real estate, retail, contact centers, manufacturing, logistics, and technology."],
  ["Can you integrate our existing systems?", "Yes. Discovery identifies available APIs, data sources, permissions, and ownership. We plan integrations around the systems your teams already use."],
  ["How long does a project take?", "It depends on the scope, integrations, data readiness, and review requirements. We agree milestones after discovery rather than promising one timeline for every project."],
  ["How is pricing decided?", "Pricing follows the agreed deliverables and engagement model. A focused assessment, a product build, and ongoing operations have different scopes. Contact us to discuss the work you have in mind."],
  ["Can we include human approvals?", "Yes. Approval gates, exception reviews, overrides, and escalation paths are designed into the workflow where they are needed."],
  ["Can the system run in our environment?", "Deployment requirements are part of the architecture discussion. We assess cloud, private, and other appropriate options against your operational constraints."],
];

export function Faq() {
  const half = Math.ceil(faqs.length / 2);
  return (
    <section data-section="faqs" className="bg-white py-12 md:pt-12 md:pb-20">
      <div className="container-x">
        <SectionHeading label="FAQs" title="Frequently asked questions" text="A little clarity about how we work and what a project can involve." />
        <div className="mt-8 grid items-start gap-3 md:mt-14 md:grid-cols-2 md:gap-x-8">
          {[0, half].map((start) => (
            <div key={start} className="space-y-3 md:space-y-4">
              {faqs.slice(start, start + half).map(([q, a], i) => (
                <details key={q} className="faq group rounded-xl border border-[#ebebeb] bg-white transition-colors open:border-brand/30 hover:border-brand/30">
                  <summary className="flex min-h-[68px] cursor-pointer list-none items-center gap-3 px-4 py-3 text-[15px] leading-[1.5] font-semibold md:min-h-20 md:gap-4 md:text-[16px] [&::-webkit-details-marker]:hidden">
                    <span className="font-bold">0{start + i + 1}.</span><span className="flex-1">{q}</span><Plus size={20} strokeWidth={1.75} className="shrink-0 transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
                  </summary>
                  <p className="px-4 pb-5 text-[14px] leading-[1.6] text-muted md:text-[16px]">{a}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-center md:mt-10"><Button href="/faqs/" variant="outline" arrow>See all questions</Button></div>
      </div>
    </section>
  );
}
