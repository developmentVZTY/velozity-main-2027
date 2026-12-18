import type { Metadata } from "next";
import { Button, Pill } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Page Not Found | Velozity Global", robots: "noindex, follow" };

export default function NotFound() {
  return (
    <section id="not-found" className="on-dark bg-night bg-[radial-gradient(52%_90%_at_100%_0%,rgb(237_28_36/0.55),transparent)] text-white">
      <div className="container-x grid min-h-[480px] content-center py-20">
        <div><Pill dark>404 · Page not found</Pill></div>
        <h1 className="type-hero mt-5">Let’s find <span className="block text-brand-soft">a better direction.</span></h1>
        <p className="type-lead mt-5 text-white/80">The page you requested is not available.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/" variant="whiteBrand" size="lg" arrow>Back to home</Button>
          <Button href="/sitemap/" variant="ghost" size="lg">Explore all pages</Button>
        </div>
      </div>
    </section>
  );
}
