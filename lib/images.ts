/** A lighter copy of a large image, made by scripts/resize-images.mjs. */
export const sized = (src: string, width: 240 | 800 | 1400) => `/sized/${width}${src}`;

/** Product dashboards are about 1 MB at full size, so browsers get a choice of widths. */
export const dashboardSources = (src: string) =>
  /^\/products\/.+-dashboard-hero\.webp$/.test(src) ? `${sized(src, 800)} 800w, ${sized(src, 1400)} 1400w` : undefined;
