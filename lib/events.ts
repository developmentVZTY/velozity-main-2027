// Dialogs are opened by window events. "vzty:open-lead" is the name the live
// site's chat mascot already dispatches, so it keeps working.
export const openLead = () => window.dispatchEvent(new Event("vzty:open-lead"));
export const openSearch = () => window.dispatchEvent(new Event("vzty:open-search"));

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window { dataLayer?: unknown[]; gtag?: Gtag; vzSid?: string }
}
export const track = (event: string, params: Record<string, unknown> = {}) => window.gtag?.("event", event, params);

const token = () => Math.random().toString(36).slice(2) + Date.now().toString(36);
export const onLiveHost = () => /(^|\.)velozityglobal\.com$/.test(location.hostname);

/** Anonymous counter behind /admin on the production host. No cookies, no personal data. */
export function beacon(data: { t: string; p: string; r?: string }) {
  if (!onLiveHost()) return;
  try {
    let vid = localStorage.getItem("vz_id"), sid = sessionStorage.getItem("vz_sid"), ns = 0;
    if (!vid) localStorage.setItem("vz_id", (vid = token()));
    if (!sid) { ns = 1; sessionStorage.setItem("vz_sid", (sid = token())); }
    window.vzSid = sid;
    const ua = navigator.userAgent, w = Math.min(screen.width || 9999, innerWidth || 9999);
    const d = /ipad|tablet|(android(?!.*mobile))/i.test(ua) ? "tablet" : /mobi|iphone|android/i.test(ua) || w <= 550 ? "mobile" : "desktop";
    const tm = localStorage.getItem("vz_team") === "1" ? 1 : 0;
    navigator.sendBeacon?.("/api/track", new Blob([JSON.stringify({ vid, sid, d, tm, wd: navigator.webdriver ? 1 : 0, ...(data.t === "pv" && { ns }), ...data })], { type: "application/json" }));
  } catch {}
}
