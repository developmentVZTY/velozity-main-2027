import data from "@/content/studio.json";

export type Work = { id: number; src: string; w: number; h: number; title: string; brand: string; ind: keyof typeof INDUSTRIES; fmt: keyof typeof FORMATS; col: string };
export type Video = { id: string; src: string; w: number; h: number; dur: number; title: string; brand: string; type: keyof typeof VIDEO_TYPES; cat: string };
export type Item = Work | Video;
export type Collection = { slug: string; name: string; desc: string; items: number[] };

export const INDUSTRIES = { brand: "Brand & Marketing", tech: "Tech & AI", beauty: "Beauty & Skincare", fragrance: "Fragrance", fitness: "Fitness & Sport", fintech: "Fintech & Crypto", product: "Products & Tech Gear", poster: "Posters & Art" };
export const FORMATS = { post: "Single post", carousel: "Carousel", product: "Product ad", campaign: "Campaign", identity: "Brand identity", poster: "Poster" };
export const VIDEO_TYPES = { product: "AI product film", ugc: "AI UGC ad", saas: "App & SaaS motion", story: "Brand story film" };

const { works, videos, collections } = data as unknown as { works: Work[]; videos: Video[]; collections: Collection[] };
const byId = new Map(works.map((w) => [w.id, w]));

export const isVideo = (item: Item): item is Video => "dur" in item;
export const thumb = (item: Item) => `/studio/assets/${isVideo(item) ? "video/posters" : "work/thumb"}/${item.src}.webp`;
export const full = (item: Work) => `/studio/assets/work/full/${item.src}.webp`;
export const clip = (item: Video) => `/studio/assets/video/${item.src}.mp4`;
export const minutes = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** Takes one from each list in turn, so the first screen shows the whole range. */
function interleave<T>(lists: T[][]) {
  const out: T[] = [];
  for (let i = 0; i < Math.max(...lists.map((l) => l.length)); i++) lists.forEach((l) => l[i] && out.push(l[i]));
  return out;
}
export const WORKS = interleave(collections.map((c) => c.items.map((id) => byId.get(id)!)));
export const VIDEOS = interleave(Object.keys(VIDEO_TYPES).map((t) => videos.filter((v) => v.type === t)));
export const COLLECTIONS = new Map(collections.map((c) => [c.slug, { ...c, works: c.items.map((id) => byId.get(id)!) }]));

/** Designs for the same brand and collection share one card. */
export function seriesOf(list: Work[]) {
  const groups = new Map<string, Work[]>();
  list.forEach((w) => { const key = `${w.col}|${w.brand}`; groups.set(key, [...(groups.get(key) ?? []), w]); });
  return [...groups.values()];
}
