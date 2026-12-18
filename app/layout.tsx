import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { Analytics } from "@/components/layout/Analytics";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LeadDialog } from "@/components/layout/LeadDialog";
import { SearchDialog } from "@/components/layout/SearchDialog";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz"], variable: "--font-bricolage", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  manifest: "/manifest.json",
  icons: { icon: { url: "/assets/brand/favicon.png", type: "image/png" }, apple: "/assets/brand/apple-touch-icon.png" },
};
export const viewport: Viewport = { themeColor: "#1746ea" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={bricolage.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <a href="#main" className="sr-only rounded-lg bg-royal px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-100">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingContact />
        <SearchDialog />
        <LeadDialog />
        <RevealObserver />
        <Analytics />
      </body>
    </html>
  );
}
