"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { beacon, track } from "@/lib/events";
import { sendToInbox } from "@/lib/forms";
import { ArrowUpRight } from "@/components/ui/primitives";

const NEEDS = ["Social media", "Product ads", "Brand identity", "Campaign", "Carousels", "AI video ads", "Videography"];
const FAILED = "Couldn't send. Please try again, or email contact@velozityglobal.com.";
const STEPS = 4;

const post = (body: object) => fetch("/api/studio-lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), keepalive: true });
const isEmail = (v: string) => /^\S+@\S+\.\S+$/.test(v);
const isPhone = (v: string) => /^\+?[\d\s()-]{7,20}$/.test(v) && v.replace(/\D/g, "").length >= 7;

/** Name, email, needs, phone. Answers are saved after each step, as the note under the form says. */
export function BriefForm({ source, autoFocus = false }: { source: string; autoFocus?: boolean }) {
  const [step, setStep] = useState(1);
  const [values, setValues] = useState({ name: "", email: "", phone: "", website: "" });
  const [needs, setNeeds] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [sending, setSending] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const draft = useRef({ id: "", last: "", done: 0 });
  const moved = useRef(autoFocus);
  const complete = step > STEPS;
  const set = (key: keyof typeof values) => (e: { target: { value: string } }) => { setNote(""); setValues({ ...values, [key]: e.target.value }); };

  const lead = useCallback(() => {
    draft.current.id ||= Math.random().toString(36).slice(2) + Date.now().toString(36);
    return { draftId: draft.current.id, name: values.name.trim(), email: values.email.trim(), phone: values.phone.trim(), needs, source, page: location.pathname, sid: window.vzSid ?? "" };
  }, [values, needs, source]);

  const saveDraft = useCallback((leaving: boolean) => {
    if (complete || values.website || !values.name.trim()) return;
    const body = { partial: true, step: draft.current.done, ...lead() };
    const text = JSON.stringify(body);
    if (text === draft.current.last) return;
    draft.current.last = text;
    if (leaving) navigator.sendBeacon("/api/studio-lead", new Blob([text], { type: "application/json" }));
    else post(body).catch(() => {});
  }, [complete, values, lead]);

  useEffect(() => {
    const leave = () => saveDraft(true);
    const hide = () => { if (document.visibilityState === "hidden") saveDraft(true); };
    addEventListener("pagehide", leave);
    document.addEventListener("visibilitychange", hide);
    return () => { removeEventListener("pagehide", leave); document.removeEventListener("visibilitychange", hide); };
  }, [saveDraft]);

  useEffect(() => {
    if (moved.current) panel.current?.querySelector<HTMLElement>("input, [tabindex]")?.focus({ preventScroll: true });
    moved.current = true;
  }, [step]);

  const problem = () =>
    step === 1 && !values.name.trim() ? "Please tell us your name."
    : step === 2 && !isEmail(values.email.trim()) ? "Please enter a valid email address."
    : step === 3 && !needs.length ? "Pick at least one thing you need."
    : step === 4 && !isPhone(values.phone.trim()) ? "Please enter a valid contact number." : "";

  async function submit(e: FormEvent) {
    e.preventDefault();
    const error = problem();
    setNote(error);
    if (error) return;
    if (step === 1 && !draft.current.done) { beacon({ t: "st_start", p: location.pathname }); track("form_start", { event_category: "studio_brief", form: source }); }
    draft.current.done = Math.max(draft.current.done, step);
    if (step < STEPS) { saveDraft(false); setStep(step + 1); return; }

    setSending(true);
    const body = lead();
    const save = post({ ...body, website: values.website }).then((r) => { if (!r.ok) throw new Error("save"); });
    const mail = values.website ? Promise.resolve() : sendToInbox({ subject: `Studio brief from ${body.name}`, from_name: "Velozity Studio", name: body.name, email: body.email, phone: body.phone, needs: needs.join(", "), source, page_url: location.href });
    const results = await Promise.allSettled([save, mail]);
    setSending(false);
    if (results.every((r) => r.status === "rejected")) { setNote(FAILED); return; }
    track("generate_lead", { event_category: "studio_brief", form: source, services: needs.join(", ") });
    setStep(STEPS + 1);
  }

  const first = values.name.trim().split(/\s+/)[0];
  const field = "mt-5 h-12 w-full rounded-[10px] border border-[#e4e4e4] bg-ice px-4 text-[16px] outline-none focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/15 aria-invalid:border-[#c9353a]";
  const question = "text-[20px] leading-[1.35] font-semibold md:text-[24px]";
  const input = (name: "name" | "email" | "phone", label: string, type: string, autoComplete: string) => (
    <input key={name} name={name} type={type} autoComplete={autoComplete} value={values[name]} onChange={set(name)} aria-label={label} placeholder={label} aria-invalid={note ? true : undefined} aria-describedby="brief-note" className={field} />
  );

  return (
    <form onSubmit={submit} noValidate className="rounded-[24px] border border-line bg-white p-6 text-ink shadow-[0_24px_60px_rgb(64_0_3/0.08)] md:p-9">
      <input type="text" name="website" value={values.website} onChange={set("website")} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
      <div className="flex items-center gap-4 text-[14px] font-medium text-slate">
        <span className="shrink-0">{complete ? "Brief ready" : `Step ${step} of ${STEPS}`}</span>
        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-blush"><i className="block h-full origin-left rounded-full bg-brand transition-transform duration-500" style={{ transform: `scaleX(${Math.min(step, STEPS) / STEPS})` }} /></span>
      </div>
      <div ref={panel} key={step} className="fade-up mt-7 min-h-[150px]">
        {step === 1 && <><p className={question}>First things first, what’s your name?</p>{input("name", "Your name", "text", "name")}</>}
        {step === 2 && <><p className={question}>Nice to meet you, {first}. What’s your email?</p>{input("email", "Email address", "email", "email")}</>}
        {step === 3 && (
          <fieldset>
            <legend className={question}>What do you need?</legend>
            <div className="mt-5 flex flex-wrap gap-2">
              {NEEDS.map((n) => (
                <label key={n} className="cursor-pointer rounded-full border border-line bg-white px-4 py-2 text-[14px] font-medium transition-colors has-checked:border-brand has-checked:bg-brand has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand">
                  <input type="checkbox" name="need" value={n} checked={needs.includes(n)} onChange={(e) => { setNote(""); setNeeds(e.target.checked ? [...needs, n] : needs.filter((x) => x !== n)); }} className="sr-only" />{n}
                </label>
              ))}
            </div>
            <p className="mt-4 text-[14px] text-muted">Pick as many as you like.</p>
          </fieldset>
        )}
        {step === 4 && <><p className={question}>Last one. What’s the best number to reach you?</p>{input("phone", "Contact number (with country code)", "tel", "tel")}</>}
        {complete && (
          <div tabIndex={-1} className="outline-none">
            <span className="grid size-12 place-items-center rounded-full bg-brand text-white"><Check size={22} /></span>
            <p className={`${question} mt-5`}>Thanks, {first}!</p>
            <p className="mt-2 text-[15px] leading-[1.6] text-muted">Your brief is with our team. We’ll reply within one business day with ideas, a timeline and a quote.</p>
          </div>
        )}
      </div>
      {!complete && (
        <>
          <p id="brief-note" role="status" className="min-h-6 text-[14px] font-medium text-[#b3262b]">{sending ? <span className="text-slate">Sending…</span> : note}</p>
          <div className="mt-3 flex items-center justify-between gap-3">
            {step > 1 ? <button type="button" onClick={() => { setNote(""); setStep(step - 1); }} className="btn-base h-11 px-4 text-[14px] font-medium text-slate hover:bg-ice"><ArrowLeft size={16} /> Back</button> : <span />}
            <button type="submit" disabled={sending} className="btn-base h-11 bg-brand px-7 text-[14px] font-medium text-white hover:bg-brand-deep disabled:opacity-60">{step === STEPS ? "Submit" : "Next"} <ArrowUpRight size={11} /></button>
          </div>
          <p className="mt-5 text-[13px] leading-[1.6] text-muted">We save your answers as you go, so we can reply even if you don’t finish. <Link href="/privacy/" className="text-brand underline">Privacy</Link></p>
        </>
      )}
    </form>
  );
}
