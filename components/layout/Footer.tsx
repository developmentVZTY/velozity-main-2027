import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { contact, footerGroups, offices, social } from "@/lib/site";
import { SocialIcon, WhatsAppIcon } from "@/components/ui/icons";
import { BackToTop, OfficeClock } from "./FooterClient";

const card = "rounded-[18px] border border-brand/12 bg-white/72";
const group = (t: string) => footerGroups.find((g) => g.title === t)!;

function Group({ title, columns = 1 }: { title: string; columns?: 1 | 2 }) {
  return (
    <div>
      <h3 className="flex items-center gap-2 text-[12px] font-bold tracking-[0.14em] text-slate uppercase"><span className="size-2 rounded-[2px] bg-brand" aria-hidden="true" />{title}</h3>
      <ul className={columns === 2 ? "mt-4 grid grid-cols-2 gap-x-5 md:gap-x-6" : "mt-4"}>
        {group(title).links.map((l) => (
          <li key={l.href + l.title}><Link href={l.href} prefetch={false} className="block py-[5px] text-[14px] leading-[20px] md:text-[15px] md:leading-[21px] font-semibold text-[#1f1f1f] transition-colors hover:text-brand">{l.title}</Link></li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#1f1f1f]/10 bg-mist text-[#1f1f1f]">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-10 py-12 md:py-16 lg:flex-row">
          <div className="max-w-[544px]">
            <Image src="/assets/img/logo-dark-370.webp" alt="Velozity Global Solutions" width={370} height={104} className="-ml-3 h-12 w-auto max-w-none" />
            <p className="mt-5 text-[16px] leading-[1.6] font-semibold tracking-[-0.01em] text-slate md:text-[18px]">Building Better Intelligence. AI products. Intelligent automation. Thoughtful engineering.</p>
          </div>
          <div className={`${card} w-full max-w-[485px] p-6`}>
            <p className="text-[22px] leading-[1.2] font-bold tracking-[-0.02em]">Have a project brief?</p>
            <p className="mt-2 text-[15px] leading-[1.5] font-semibold text-slate">Tell us what could work better. We’ll help you find the intelligent way forward.</p>
            <div className="mt-5 flex flex-wrap items-center gap-5">
              <Link href="/inquiry/" data-track="cta_click" className="btn-base h-11 rounded-xl bg-brand px-5 text-[15px] font-bold text-white hover:bg-brand-deep">Send a project brief <ArrowRight size={17} /></Link>
              <a href={`mailto:${contact.email}`} className="text-[14px] font-semibold hover:text-brand">{contact.email}</a>
            </div>
          </div>
        </div>

        <nav aria-label="Footer" className="grid gap-10 border-t border-[#1f1f1f]/10 py-11 sm:grid-cols-2 lg:grid-cols-[2fr_2fr_1fr]">
          <Group title="Services" columns={2} />
          <Group title="Software" columns={2} />
          <Group title="Company" />
          <Group title="Chennai" columns={2} />
          <Group title="Hardware" />
          <div className="space-y-10"><Group title="Solutions" /><Group title="Guides" /></div>
        </nav>

        <section aria-labelledby="offices">
          <p className="flex items-center gap-2 text-[12px] font-bold tracking-[0.14em] text-slate uppercase"><span className="size-2 rounded-[2px] bg-brand" aria-hidden="true" />Our offices</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
            <h2 id="offices" className="text-[22px] leading-[1.15] font-bold tracking-[-0.02em] md:text-[28px]">Based in Chennai. Building globally.</h2>
            <Link href="/locations/" className="flex items-center gap-1.5 text-[14px] font-bold text-brand hover:underline">See our locations <ArrowRight size={15} /></Link>
          </div>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {offices.map((o) => (
              <li key={o.country} className={`${card} flex flex-col p-5`}>
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand/8 text-[21px]" aria-hidden="true">{o.flag}</span>
                  <div><p className="text-[16px] leading-5 font-bold">{o.country}</p>{o.city && <p className="text-[13px] leading-5 font-semibold text-slate">{o.city}</p>}</div>
                </div>
                {o.address && <address className="mt-4 text-[14px] leading-[1.55] font-semibold text-slate not-italic">{o.address}</address>}
                {o.address && <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.address)}`} target="_blank" rel="noopener" className="mt-3 text-[13px] font-bold text-brand hover:underline">Get directions ↗</a>}
                {o.tz && <OfficeClock tz={o.tz} />}
              </li>
            ))}
          </ul>
        </section>

        <ul className={`${card} mt-10 grid divide-y divide-brand/12 px-6 md:grid-cols-3 md:divide-x md:divide-y-0 md:py-5`}>
          {[
            { icon: <Mail size={18} />, label: "Email", value: contact.email, href: `mailto:${contact.email}`, event: undefined },
            { icon: <Phone size={18} />, label: "Phone", value: contact.phone, href: contact.phoneHref, event: "phone_click" },
            { icon: <WhatsAppIcon size={18} />, label: "WhatsApp", value: "Chat on WhatsApp", href: contact.whatsapp, event: "whatsapp_click" },
          ].map((c, i) => (
            <li key={c.label} className={`flex gap-3.5 py-5 md:py-1 ${i ? "md:pl-6" : ""}`}>
              <span className="grid size-9 shrink-0 place-items-center rounded-[11px] bg-brand/8 text-brand">{c.icon}</span>
              <div>
                <h3 className="text-[11px] font-bold tracking-[0.12em] text-slate uppercase">{c.label}</h3>
                <a href={c.href} data-track={c.event} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})} className="text-[17px] leading-[1.3] font-bold tracking-[-0.01em] hover:text-brand">{c.value}</a>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-[#1f1f1f]/10 py-6">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-semibold text-slate">
            <span>© {new Date().getFullYear()} Velozity Global Solutions India Private Limited</span>
            <Link href="/terms/" className="hover:text-brand">Terms</Link>
            <Link href="/privacy/" className="hover:text-brand">Privacy</Link>
            <Link href="/sitemap/" className="hover:text-brand">Sitemap</Link>
          </div>
          <div className="flex items-center gap-2">
            {social.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener" aria-label={s.label} className="grid size-9 place-items-center rounded-full border border-[#1f1f1f]/10 transition-colors hover:border-brand hover:bg-brand hover:text-white"><SocialIcon name={s.label} /></a>
            ))}
            <BackToTop />
          </div>
        </div>
      </div>
      <p aria-hidden="true" className="pointer-events-none -mb-[0.28em] text-center text-[25vw] leading-[0.8] font-bold tracking-[-0.05em] text-brand/10 select-none lg:text-[272px]">velozity</p>
    </footer>
  );
}
