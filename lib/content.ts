import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";

export type PageRecord = {
  route: string;
  template: "page" | "guide" | "studio";
  meta: { title: string; canonical: string | null; tags: Record<string, string> };
  jsonLd: object[];
  html: string;
};

const DIR = join(process.cwd(), "content/pages");
const fileFor = (slug: string[]) => join(DIR, `${slug.length ? slug.join("__") : "index"}.json`);

export const getPage = (slug: string[]): PageRecord => JSON.parse(readFileSync(fileFor(slug), "utf8"));

/** Routes rendered from imported markup. Home and Studio have their own components. */
export const allSlugs = () =>
  readdirSync(DIR)
    .filter((f) => f.endsWith(".json") && !["index.json", "studio.json"].includes(f))
    .map((f) => f.replace(/\.json$/, "").split("__"));

/** Re-emits each page's original head tags so search listings carry over unchanged. */
export function metadataFor(page: PageRecord): Metadata {
  const t = page.meta.tags;
  return {
    title: page.meta.title,
    description: t.description,
    alternates: page.meta.canonical ? { canonical: page.meta.canonical } : undefined,
    robots: t.robots,
    openGraph: {
      title: t["og:title"],
      description: t["og:description"],
      url: t["og:url"],
      siteName: t["og:site_name"],
      type: t["og:type"] as "website",
      locale: t["og:locale"],
      images: [{
        url: t["og:image"],
        alt: t["og:image:alt"],
        width: t["og:image:width"],
        height: t["og:image:height"],
      }],
    },
    twitter: {
      card: "summary_large_image",
      title: t["twitter:title"],
      description: t["twitter:description"],
      images: [t["twitter:image"]],
    },
    other: t["facebook-domain-verification"] ? { "facebook-domain-verification": t["facebook-domain-verification"] } : undefined,
  };
}
