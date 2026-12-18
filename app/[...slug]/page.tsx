import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { BriefDialog } from "@/components/studio/BriefDialog";
import { PageContent } from "@/components/content/PageContent";
import "@/app/styles/inner.css";
import { allSlugs, getPage, metadataFor } from "@/lib/content";

type Props = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;
export const generateStaticParams = () => allSlugs().map((slug) => ({ slug }));
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => metadataFor(getPage((await params).slug));

export default async function ContentPage({ params }: Props) {
  const page = getPage((await params).slug);
  const guide = page.template === "guide";
  return (
    <>
      <JsonLd data={page.jsonLd} />
      <PageContent html={page.html} template={guide ? "guide" : "page"} />
      {guide && <BriefDialog />}
    </>
  );
}
