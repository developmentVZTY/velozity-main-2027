"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { track } from "@/lib/events";
import { FORM_FAILED, FORM_OK, sendToInbox } from "@/lib/forms";
import { reducedMotion } from "@/lib/hooks";

type Root = { root: HTMLElement; signal: AbortSignal };
const all = <T extends Element = HTMLElement>(root: ParentNode, s: string) => [...root.querySelectorAll<T>(s)];

/** Contact, inquiry and demo forms. Same fields and inbox as the previous site. */
function contactForms({ root, signal }: Root) {
  all<HTMLFormElement>(root, "[data-contact-form]").forEach((form) => {
    const button = form.querySelector<HTMLButtonElement>("[type=submit]")!;
    const status = form.querySelector<HTMLElement>("[role=status]")!;
    const label = [...button.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim());
    const idle = label?.textContent ?? "";
    const setLabel = (t: string) => { if (label) label.textContent = t; };

    // Links such as /inquiry/?product=On-Prem+OS&interest=... arrive pre-filled.
    const query = new URLSearchParams(location.search);
    const interest = form.querySelector<HTMLSelectElement>("[name=interest]");
    const wanted = query.get("interest");
    if (interest && wanted && [...interest.options].some((o) => o.value === wanted)) interest.value = wanted;
    const message = form.querySelector<HTMLTextAreaElement>("[name=message]");
    const product = query.get("product");
    const prefill = query.get("message") || (product && `I’m interested in ${product}. Please share more details and help me schedule a demo.`);
    if (message && prefill) message.value = prefill;

    let started = false;
    form.addEventListener("focusin", () => { if (!started) { started = true; track("form_start", { event_category: "form" }); } }, { signal });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      data.page_url = location.href;
      for (const k of ["utm_source", "utm_medium", "utm_campaign"]) {
        try { if (k in data) data[k] = sessionStorage.getItem(k) ?? ""; } catch {}
      }
      button.disabled = true;
      setLabel("Sending…");
      status.textContent = "";
      try {
        await sendToInbox(data);
        track("generate_lead", { event_category: "form", interest: data.interest ?? "", industry: data.industry ?? "", company: data.company ?? "" });
        status.textContent = FORM_OK;
        setLabel("Sent");
        form.reset();
      } catch {
        status.textContent = FORM_FAILED;
        button.disabled = false;
        setLabel(idle);
      }
    }, { signal });
  });
}

/** Category chips plus search, shared by Insights, Use cases and the Studio guides index. */
function filterList(o: { items: HTMLElement[]; chips: HTMLButtonElement[]; chipValue: (b: HTMLElement) => string; categories: (i: HTMLElement) => string[]; text: (i: HTMLElement) => string; field: HTMLInputElement | null; done: (n: number) => void; signal: AbortSignal }) {
  let category = "all";
  const apply = () => {
    const term = (o.field?.value ?? "").toLowerCase().trim();
    let n = 0;
    o.items.forEach((item) => {
      const show = (category === "all" || o.categories(item).includes(category)) && (!term || o.text(item).includes(term));
      item.hidden = !show;
      if (show) n++;
    });
    o.done(n);
  };
  o.chips.forEach((chip) => chip.addEventListener("click", () => {
    category = o.chipValue(chip);
    o.chips.forEach((c) => { c.classList.toggle("active", c === chip); c.setAttribute("aria-pressed", String(c === chip)); });
    apply();
  }, { signal: o.signal }));
  o.field?.addEventListener("input", apply, { signal: o.signal });
  return apply;
}

function libraries({ root, signal }: Root) {
  const library = root.querySelector<HTMLElement>(".library");
  if (library) {
    filterList({
      items: all(library, ".library-item"), chips: all<HTMLButtonElement>(library, "[data-filter]"), chipValue: (b) => b.dataset.filter!,
      categories: (i) => i.dataset.category!.split(","), text: (i) => i.dataset.search ?? "", field: library.querySelector("[data-library-search]"), signal,
      done: (n) => {
        library.querySelector<HTMLElement>(".empty-results")!.hidden = n > 0;
        library.querySelector<HTMLElement>(".result-count")!.textContent = `${n} ${n === 1 ? "result" : "results"}`;
      },
    });
  }
  const guides = root.querySelector<HTMLElement>("#blog-grid");
  if (guides) {
    filterList({
      items: all(guides, ".post-card"), chips: all<HTMLButtonElement>(root, ".cat-chips button"), chipValue: (b) => b.dataset.cat!,
      categories: (i) => [i.dataset.cat!], text: (i) => i.dataset.text ?? "", field: root.querySelector("#blog-q"), signal,
      done: (n) => { root.querySelector("#blog-count")!.textContent = `${n} ${n === 1 ? "guide" : "guides"}`; },
    })();
  }
}

/** Studio guides: table-of-contents highlight and progress, copyable prompts, videos that play in view. */
function guideTools({ root, signal }: Root) {
  const article = root.querySelector<HTMLElement>("#article");
  if (article) {
    const links = all<HTMLAnchorElement>(root, ".toc a");
    const heads = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter((h) => h !== null);
    const bar = root.querySelector<HTMLElement>(".toc__progress i");
    const onScroll = () => {
      const r = article.getBoundingClientRect();
      if (bar) bar.style.transform = `scaleX(${Math.max(0, Math.min(1, -r.top / (r.height - innerHeight * 0.6 || 1)))})`;
      const current = heads.findLast((h) => h.getBoundingClientRect().top < 150) ?? heads[0];
      links.forEach((a) => a.classList.toggle("is-on", a.hash === `#${current?.id}`));
    };
    window.addEventListener("scroll", onScroll, { passive: true, signal });
    onScroll();
  }
  root.addEventListener("click", async (e) => {
    const button = (e.target as Element).closest<HTMLElement>(".prompt__copy");
    if (!button) return;
    try {
      await navigator.clipboard.writeText(button.closest(".prompt")!.querySelector("code")!.innerText);
      button.textContent = "Copied ✓";
    } catch { button.textContent = "Select to copy"; }
    setTimeout(() => { button.textContent = "Copy prompt"; }, 1800);
  }, { signal });

  const videos = all<HTMLVideoElement>(root, "video[data-autoplay]");
  if (videos.length && !reducedMotion()) {
    const io = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
      const v = target as HTMLVideoElement;
      if (isIntersecting) v.play().catch(() => {}); else v.pause();
    }), { threshold: 0.3 });
    videos.forEach((v) => { v.muted = true; io.observe(v); });
    signal.addEventListener("abort", () => io.disconnect());
  }
}

/** "Cost of a slow reply" estimator on the real estate agent page. */
function commissionCalculator({ root, signal }: Root) {
  const input = (id: string) => root.querySelector<HTMLInputElement>(`#${id}`)!;
  const currency = root.querySelector<HTMLSelectElement>("#rc-cur");
  if (!currency) return;
  const defaults: Record<string, number> = { AED: 49000, INR: 200000, USD: 13000 };
  let last = currency.value;
  const value = (id: string) => Math.max(0, parseFloat(input(id).value) || 0);
  const run = () => {
    const deals = value("rc-leads") * (Math.min(value("rc-slow"), 100) / 100) * (Math.min(value("rc-conv"), 100) / 100);
    const amount = Math.round(deals * value("rc-comm")).toLocaleString(currency.value === "INR" ? "en-IN" : "en-US");
    root.querySelector("#rc-out")!.textContent = `${currency.value} ${amount}`;
    root.querySelector("#rc-sub")!.textContent = `every month · about ${deals.toFixed(1)} deals`;
  };
  currency.addEventListener("change", () => {
    if (value("rc-comm") === defaults[last]) input("rc-comm").value = String(defaults[currency.value]);
    last = currency.value;
    run();
  }, { signal });
  ["rc-leads", "rc-slow", "rc-conv", "rc-comm"].forEach((id) => input(id).addEventListener("input", run, { signal }));
  run();
}

/** KMF Nandini case study: referral banner and the English/Kannada name. */
function kmfCaseStudy({ root, signal }: Root) {
  const name = root.querySelector<HTMLElement>(".kmf-flip");
  if (!name) return;
  const source = new URLSearchParams(location.search).get("utm_source");
  if (source === "kmfnandini") root.querySelector("#kmf-referral")?.classList.add("active");
  track("case_study_view", { case_study: "kmf_nandini", source: source || "direct" });
  if (reducedMotion()) return;
  const names = ["KMF Nandini", "ಕೆಎಂಎಫ್ ನಂದಿನಿ"];
  let i = 0;
  name.style.transition = "opacity .4s";
  const id = setInterval(() => {
    name.style.opacity = "0";
    setTimeout(() => { i = 1 - i; name.textContent = names[i]; name.lang = i ? "kn" : "en"; name.style.opacity = "1"; }, 400);
  }, 3000);
  signal.addEventListener("abort", () => clearInterval(id));
}

/** Attaches behaviour to imported page bodies; everything stays readable without it. */
export function ContentEnhancer() {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-content]");
    if (!root) return;
    const stop = new AbortController();
    const ctx = { root, signal: stop.signal };
    [contactForms, libraries, guideTools, commissionCalculator, kmfCaseStudy].forEach((enhance) => enhance(ctx));
    return () => stop.abort();
  }, [pathname]);
  return null;
}
