import { AboutTabs } from "@/components/home/AboutTabs";
import { Approach } from "@/components/home/Approach";
import { Capabilities } from "@/components/home/Capabilities";
import { Ecosystem } from "@/components/home/Ecosystem";
import { Faq } from "@/components/home/Faq";
import { HardwareBanner } from "@/components/home/HardwareBanner";
import { Hero } from "@/components/home/Hero";
import { Insights } from "@/components/home/Insights";
import { IntelligenceBanner } from "@/components/home/IntelligenceBanner";
import { LogoMarquee } from "@/components/home/LogoMarquee";
import { Products } from "@/components/home/Products";
import { Projects } from "@/components/home/Projects";
import { Stats } from "@/components/home/Stats";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyVelozity } from "@/components/home/WhyVelozity";
import { WorkflowShowcase } from "@/components/home/WorkflowShowcase";
import { JsonLd } from "@/components/JsonLd";
import { ClosingCta } from "@/components/ui/ClosingCta";
import { getPage, metadataFor } from "@/lib/content";

const page = getPage([]);
export const metadata = metadataFor(page);

export default function Home() {
  return (
    <>
      <JsonLd data={page.jsonLd} />
      <Hero />
      <LogoMarquee />
      <HardwareBanner />
      <WhyVelozity />
      <Projects />
      <WorkflowShowcase />
      <Approach />
      <Products />
      <Ecosystem />
      <Stats />
      <Capabilities />
      <IntelligenceBanner />
      <Testimonials />
      <AboutTabs />
      <Insights />
      <Faq />
      <ClosingCta />
    </>
  );
}
