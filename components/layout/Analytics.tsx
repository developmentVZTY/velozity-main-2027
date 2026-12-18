"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { beacon, onLiveHost, track } from "@/lib/events";
import { CLARITY_ID, GA_ID } from "@/lib/site";

const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"];

const stored = (store: () => Storage, key: string) => { try { return store().getItem(key) ?? ""; } catch { return ""; } };
const loadScript = (src: string, id?: string) => {
  const s = document.createElement("script");
  s.src = src; s.async = true;
  if (id) s.id = id;
  document.head.append(s);
};

function pageView(path: string) {
  let r = "";
  if (document.referrer) { const h = new URL(document.referrer).hostname; if (h !== location.hostname) r = h; }
  beacon({ t: "pv", p: (document.getElementById("not-found") ? "404:" : "") + path, r });
}

export function Analytics() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    try { UTM.forEach((k) => { const v = q.get(k); if (v) sessionStorage.setItem(k, v); }); } catch {}
    window.dataLayer ??= [];

    if (onLiveHost() && !window.gtag) {
      // gtag needs the raw arguments object, not an array.
      window.gtag = function gtag() { window.dataLayer!.push(arguments); }; // eslint-disable-line prefer-rest-params
      window.gtag("js", new Date());
      window.gtag("config", GA_ID);
      loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
      if (stored(() => localStorage, "vz_team") !== "1") {
        const w = window as unknown as { clarity?: { (...a: unknown[]): void; q?: unknown[] } };
        w.clarity ??= function clarity() { (w.clarity!.q ??= []).push(arguments); }; // eslint-disable-line prefer-rest-params
        loadScript(`https://www.clarity.ms/tag/${CLARITY_ID}`);
      }
    }

    const onClick = (e: MouseEvent) => {
      const target = e.target as Element;
      const el = target.closest<HTMLElement>("[data-track]");
      const a = target.closest<HTMLAnchorElement>("a[href]");
      const text = (n: Element) => (n.textContent ?? "").trim().slice(0, 60);
      if (el) window.dataLayer!.push({ event: el.dataset.track, element: text(el) });
      if (el?.dataset.track === "cta_click") track("cta_click", { event_category: "engagement", link_text: text(el), link_url: el.getAttribute("href") ?? "" });
      if (el?.dataset.cta) track(el.dataset.track!, { cta: el.dataset.cta, source: new URLSearchParams(location.search).get("utm_source") || "direct" });
      if (a?.protocol === "tel:") track("phone_click", { link_url: a.href });
      else if (a?.hostname && a.hostname !== location.hostname) track("outbound_click", { event_category: "engagement", link_url: a.href, link_text: text(a) });
    };
    document.addEventListener("click", onClick);

    // The existing chat mascot: loads on first interaction or once idle.
    const events = ["pointerdown", "keydown", "touchstart", "scroll"] as const;
    let idle: ReturnType<typeof setTimeout>;
    const loadBot = () => {
      events.forEach((n) => removeEventListener(n, loadBot));
      clearTimeout(idle);
      if (!document.getElementById("velo-bot-loader")) loadScript("/velo-bot/velo-bot.min.js?v=1.1.1", "velo-bot-loader");
    };
    events.forEach((n) => addEventListener(n, loadBot, { passive: true }));
    idle = setTimeout(loadBot, 5000);

    return () => {
      document.removeEventListener("click", onClick);
      events.forEach((n) => removeEventListener(n, loadBot));
      clearTimeout(idle);
    };
  }, []);

  useEffect(() => {
    if (onLiveHost()) {
      pageView(pathname);
      if (!first.current) track("page_view", { page_path: pathname, page_location: location.href });
    }
    first.current = false;

    const left = new Set([25, 50, 75, 100]);
    const onScroll = () => {
      const pct = Math.round((scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)) * 100);
      left.forEach((m) => { if (pct >= m) { left.delete(m); track("scroll_depth", { event_category: "engagement", depth: `${m}%` }); } });
    };
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      track("section_view", { event_category: "engagement", section: (e.target as HTMLElement).dataset.section || e.target.className.split(" ")[0] });
      seen.unobserve(e.target);
    }), { threshold: 0.3 });
    document.querySelectorAll("main section").forEach((s) => seen.observe(s));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); seen.disconnect(); };
  }, [pathname]);

  return null;
}
