// After `npm run build`: confirms every page of the current site is exported with the same
// title, search metadata, structured data and headings, and that no internal link or asset is broken.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { load } from "cheerio";

const ROOT = fileURLToPath(new URL("..", import.meta.url)), OUT = join(ROOT, "out"), PAGES = join(ROOT, "content/pages");
const SITE = "https://www.velozityglobal.com";
// Served by the production host, not by this project.
const HOST_OWNED = /^\/(api|admin)(\/|$)/;

const problems = [];
const fail = (route, message) => problems.push(`${route}  ${message}`);
const outFile = (path) => {
  const p = join(OUT, decodeURIComponent(path));
  return [p, join(p, "index.html")].find((f) => existsSync(f) && statSync(f).isFile());
};
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

const ids = new Map();
const idsOf = (file) => {
  if (!ids.has(file)) { const $ = load(readFileSync(file, "utf8")); ids.set(file, new Set($("[id]").map((_, e) => $(e).attr("id")).get())); }
  return ids.get(file);
};

const records = readdirSync(PAGES).map((f) => JSON.parse(readFileSync(join(PAGES, f), "utf8")));
const routes = new Set(records.map((r) => r.route));
const sitemap = [...readFileSync(join(ROOT, "public/sitemap.xml"), "utf8").matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].replace(SITE, ""));
for (const route of sitemap) if (!routes.has(route)) fail(route, "in sitemap.xml but has no page");

let links = 0;
for (const { route, meta, jsonLd, html } of records) {
  const file = outFile(route);
  if (!file) { fail(route, "not exported"); continue; }
  const $ = load(readFileSync(file, "utf8"));

  if ($("head title").text() !== meta.title) fail(route, `title is "${$("head title").text()}"`);
  if (($('link[rel="canonical"]').attr("href") ?? null) !== meta.canonical) fail(route, `canonical is ${$('link[rel="canonical"]').attr("href")}`);
  if (!$('link[rel="icon"]').length || !$('link[rel="manifest"]').length) fail(route, "favicon or manifest link missing");
  for (const key of ["description", "robots", "og:title", "og:description", "og:image", "og:url", "og:type", "twitter:title", "twitter:description", "twitter:image"]) {
    const found = $(`meta[name="${key}"], meta[property="${key}"]`).attr("content");
    if (meta.tags[key] && found !== meta.tags[key]) fail(route, `${key}: expected "${meta.tags[key]}", found "${found}"`);
  }
  const ld = $('script[type="application/ld+json"]').map((_, e) => $(e).text()).get().map((t) => JSON.parse(t));
  if (!same(ld, jsonLd)) fail(route, "structured data differs");
  if ($("h1").length !== 1) fail(route, `${$("h1").length} h1 elements`);

  // Imported pages keep every word of their original body.
  if (html && route !== "/studio/") {
    const words = (t) => t.replace(/\s+/g, "");
    if (words($("[data-content]").text()) !== words(load(html).text())) fail(route, "body text differs");
  }

  for (const el of $("a[href], img[src], video[src], source[src], video[poster]").toArray()) {
    for (const attr of ["href", "src", "poster"]) {
      const value = $(el).attr(attr);
      if (!value || (el.tagName === "a" && attr !== "href")) continue;
      const url = new URL(value, SITE + route);
      if (url.origin !== SITE || !url.protocol.startsWith("http") || HOST_OWNED.test(url.pathname)) continue;
      links++;
      const target = outFile(url.pathname);
      if (!target) fail(route, `broken ${attr}: ${value}`);
      else if (url.hash.length > 1 && !/^#[wc]\//.test(url.hash) && target.endsWith(".html") && !idsOf(target).has(decodeURIComponent(url.hash.slice(1)))) fail(route, `missing anchor: ${value}`);
      else if (target.endsWith("index.html") && !url.pathname.endsWith("/")) fail(route, `link without trailing slash: ${value}`);
    }
  }
}

console.log(`${records.length} pages, ${sitemap.length} sitemap routes, ${links} internal links and assets checked.`);
if (problems.length) {
  console.log(`${problems.length} problem(s):\n` + [...new Set(problems)].slice(0, 80).join("\n"));
  process.exit(1);
}
console.log("All match.");
