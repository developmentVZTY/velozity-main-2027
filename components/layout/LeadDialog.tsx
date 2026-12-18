"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { openLead } from "@/lib/events";
import { FORM_FAILED, FORM_OK, sendToInbox } from "@/lib/forms";
import { ArrowUpRight } from "@/components/ui/primitives";
import { closeOnBackdrop } from "./dialog";

// Studio has its own brief form, so the general prompt stays out of its way.
const EXCLUDED = /^\/(contact|inquiry|privacy|terms|careers|studio)(\/|$)/;
const SHOWN = "vzty-lead-shown";
const wasShown = () => { try { return sessionStorage.getItem(SHOWN) === "1"; } catch { return false; } };

export function LeadDialog() {
  const pathname = usePathname();
  const excluded = EXCLUDED.test(pathname);
  const dialog = useRef<HTMLDialogElement>(null);
  const [pill, setPill] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  useEffect(() => {
    const open = () => {
      if (dialog.current?.open) return;
      document.querySelectorAll<HTMLDialogElement>("dialog[open]").forEach((d) => d.close());
      dialog.current?.showModal();
      try { sessionStorage.setItem(SHOWN, "1"); } catch {}
    };
    window.addEventListener("vzty:open-lead", open);
    if (new URLSearchParams(location.search).get("demo") === "1") open();
    return () => window.removeEventListener("vzty:open-lead", open);
  }, []);

  // Same prompts as the current site: exit intent on desktop, a long scroll back up on touch.
  useEffect(() => {
    const entered = Date.now();
    let deepest = 0, last = scrollY, up = 0;
    const eligible = () => !excluded && !wasShown() && Date.now() - entered > 25_000;
    const onLeave = (e: MouseEvent) => { if (e.clientY <= 0 && eligible()) openLead(); };
    const onScroll = () => {
      const y = scrollY;
      deepest = Math.max(deepest, y);
      up = y < last ? up + last - y : 0;
      last = y;
      const nearEnd = document.documentElement.scrollHeight - y - innerHeight < innerHeight * 1.2;
      setPill(!excluded && y > innerHeight * 2.4 && !nearEnd);
      if (matchMedia("(pointer:coarse)").matches && deepest > 600 && up > 200 && y < deepest * 0.5 && eligible()) openLead();
    };
    onScroll();
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { document.removeEventListener("mouseleave", onLeave); window.removeEventListener("scroll", onScroll); };
  }, [excluded]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setState("sending");
    try {
      await sendToInbox({ email: data.get("email"), interest: data.get("interest"), subject: `Lead from ${location.pathname}`, from_name: "Velozity Lead Popup", page_url: location.href });
      form.reset();
      setState("sent");
    } catch { setState("failed"); }
  }

  return (
    <>
      <dialog ref={dialog} aria-labelledby="lead-title" onClick={closeOnBackdrop} className="m-auto w-[min(920px,calc(100%-32px))] overflow-hidden rounded-[24px] bg-white text-ink shadow-[0_30px_80px_rgb(0_0_0/0.3)] backdrop:bg-black/55">
        <div className="grid md:grid-cols-[340px_1fr]">
          <div className="on-dark hidden flex-col justify-between bg-night bg-[radial-gradient(90%_70%_at_0%_100%,rgb(237_28_36/0.6),transparent),linear-gradient(rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.06)_1px,transparent_1px)] bg-size-[100%_100%,34px_34px,34px_34px] p-8 text-white md:flex">
            <Image src="/assets/img/logo-light-370.webp" alt="" width={370} height={104} className="-ml-2 h-11 w-fit" />
            <p className="text-[32px] leading-[1.15] font-semibold tracking-[-0.02em]">Big ideas.<br />A useful next step.</p>
          </div>
          <div className="relative p-6 md:p-10">
            <button type="button" aria-label="Close email form" onClick={() => dialog.current?.close()} className="absolute top-4 right-4 grid size-9 place-items-center rounded-full bg-ice hover:bg-brand hover:text-white"><X size={18} /></button>
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((n) => <Image key={n} src={`/assets/img/face-${n}-72.webp`} alt="Velozity Global team member" width={36} height={36} className="size-9 rounded-full border-2 border-white" />)}
            </div>
            <h2 id="lead-title" className="mt-4 pr-8 text-[24px] leading-[1.2] font-semibold">Let’s build something useful.</h2>
            <p className="mt-2 text-[15px] leading-[1.6] text-muted">Tell us where to reach you. We’ll help you explore AI products, automation, and the right next step for your business.</p>
            <form onSubmit={submit} className="mt-6">
              <label htmlFor="lead-email" className="text-[14px] font-semibold">Work email</label>
              <input id="lead-email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@company.com" className="mt-2 h-12 w-full rounded-xl border border-line bg-ice px-4 text-[16px] outline-none focus:border-brand focus:bg-white" />
              <fieldset className="mt-5">
                <legend className="text-[14px] font-semibold">I’m interested in</legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {[["Business automation", "Business automation"], ["AI product development", "Building an AI product"]].map(([value, label], i) => (
                    <label key={value} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-line px-4 text-[14px] font-medium has-checked:border-brand has-checked:bg-brand/5 has-checked:text-brand">
                      <input type="radio" name="interest" value={value} defaultChecked={i === 0} className="accent-brand" />{label}
                    </label>
                  ))}
                </div>
              </fieldset>
              <button type="submit" disabled={state === "sending" || state === "sent"} className="btn-base mt-6 h-12 w-full bg-brand text-[16px] font-semibold text-white hover:bg-brand-deep disabled:opacity-60">{state === "sending" ? "Sending…" : state === "sent" ? "Sent" : "Let’s connect"}</button>
              <p role="status" className="mt-3 text-[14px] font-medium empty:hidden">{state === "sent" ? FORM_OK : state === "failed" ? FORM_FAILED : ""}</p>
              <p className="mt-3 text-[12px] leading-[1.6] text-muted">By submitting, you agree that Velozity may contact you about your enquiry. <Link href="/privacy/" className="underline">Privacy information</Link></p>
            </form>
            <Link href="/inquiry/" onClick={() => dialog.current?.close()} className="mt-4 inline-flex items-center gap-2 text-[14px] font-semibold text-brand">Have a project brief? Tell us more <ArrowUpRight size={10} /></Link>
          </div>
        </div>
      </dialog>

      <div inert={!pill} className={`fixed bottom-6 left-1/2 z-40 hidden -translate-x-1/2 rounded-xl border border-line bg-white p-1.5 shadow-[0_16px_40px_rgb(0_0_0/0.18)] transition-all duration-300 md:flex ${pill ? "opacity-100" : "translate-y-6 opacity-0"}`}>
        <button type="button" data-track="cta_click" onClick={openLead} className="btn-base h-10 px-5 text-[14px] font-semibold text-ink hover:text-brand">Get started</button>
        <button type="button" data-track="cta_click" onClick={openLead} className="btn-base h-10 bg-brand px-5 text-[14px] font-semibold text-white hover:bg-brand-deep">Book a demo <ArrowUpRight size={11} /></button>
      </div>
    </>
  );
}
