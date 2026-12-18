# Velozity Global Solutions website

The public site at www.velozityglobal.com: Next.js 16 (static export), React 19, TypeScript, Tailwind CSS 4, Motion and Lucide icons.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies (Node 20.9 or newer) |
| `npm run dev` | Local development at http://localhost:3000 |
| `npm run build` | Export the whole site as static files to `out/` |
| `npm run preview` | Serve `out/` at http://localhost:4173 |
| `npm run check` | After a build: check every page's title, search metadata, structured data, headings, links and assets |
| `npm run images` | Recreate the lighter copies of large images in `public/sized/` |
| `npm run typecheck` | TypeScript check |

## Where things are

| Path | Contents |
| --- | --- |
| `app/page.tsx`, `components/home/` | Homepage, one component per section |
| `app/studio/`, `components/studio/` | Studio page, gallery viewer and brief form |
| `app/[...slug]/page.tsx` | Every other page, built from `content/pages/*.json` |
| `components/layout/`, `components/ui/` | Header, mega menus, search, footer, shared buttons, cards and dialogs |
| `components/content/ContentEnhancer.tsx` | Behaviour inside content pages: forms, filters, calculators, accordions |
| `content/` | Navigation, footer, products, testimonials, insights and page content |
| `app/globals.css` | Colours, type and shared styles |
| `app/styles/` | Styles for content pages |
| `lib/site.ts` | Contact details, offices, social links, form and analytics IDs |

## Editing pages

Each file in `content/pages/` holds one page: its route, title and metadata (`meta`), structured data (`jsonLd`) and body (`html`). `services__ai-strategy.json` is `/services/ai-strategy/`. `index.json` and `studio.json` supply only the metadata and structured data for those two pages.

To add a page, add a JSON file there, then add the URL to `public/sitemap.xml` and, if it should be searchable, to `public/search-index.json`. Run `npm run build` and `npm run check`.

Do not run `scripts/import-content.mjs` for normal edits. It was used once to bring the previous site's pages in, and it overwrites `content/pages/`.

## Deploying

Run `npm run build` and `npm run check`, then publish the contents of `out/` on the existing host. URLs are unchanged, including the trailing slashes.

These paths belong to the host and are not in this project. Keep them when replacing the site files:

- `/api/track`, `/api/lead`, `/api/studio-lead`, `/api/chat`
- `/admin/`

## Forms and analytics

Forms are live wherever the site runs, including localhost: they post to the same Web3Forms inbox as before, so a test submission sends a real enquiry. Google Analytics, Clarity and the `/api/track` counter run only on velozityglobal.com.
