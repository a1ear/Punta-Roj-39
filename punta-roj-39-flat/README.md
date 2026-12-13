# Kape Al Vista website

The website for Kape Al Vista, a café and restaurant serving burgers, coffee
and Thai food on Rojas Street, Kabankalan City, Negros Occidental.

Three pages, all static (no backend, no database, no forms):

- `/`: home (hero, best sellers, about, menu call-to-action)
- `/menu`: full menu with prices; `/menu?category=coffee` opens a tab
- `/contact`: address, hours, map and directions

Built with Vite, React 19, TypeScript, Tailwind CSS v4 and React Router.

## Run it locally

Requires Node 20.19+ or 22.12+.

```bash
npm ci          # install exact versions from package-lock.json
npm run dev     # dev server at http://localhost:5173
```

## Checks and build

```bash
npm run lint    # ESLint
npx tsc -b      # full type check (also the first step of npm run build)
npm run build   # type check + production build into dist/
npm run preview # serve the production build locally
```

`npm run typecheck` exists but runs against the root `tsconfig.json`, which
has no files of its own; use `npx tsc -b` for a real type check.

`dist/` is build output. Vercel builds from source, so don't edit it by hand.

## Deploy

- Vercel builds the `main` branch. The project's **Root Directory** is
  `punta-roj-39-flat`, so `vercel.json` lives in this folder.
- Every other branch or pull request gets its own preview URL.
- `vercel.json` rewrites `/menu` and `/contact` to the app, so they work as
  direct links. Unknown paths get a real 404 with `public/404.html`. If you
  add a page, add its rewrite here and its URL to `public/sitemap.xml`.
- **Rollback:** in the Vercel dashboard, open Deployments, find the last good
  production deployment and choose **Promote to Production** (Instant
  Rollback). Then fix forward on a branch.

## Where the content lives

| What | File |
|------|------|
| Name, site URL, address, phone, opening hours, Facebook, map links | `src/data/site.ts` |
| Menu items, descriptions, prices, categories | `src/data/menu.ts` |
| Photos (menu, hero, about, social preview) | `public/images/` |

Everything else reads from these: the footer hours, the best-sellers section
(looked up by dish name in `menu.ts`), and the search-engine structured data.
Change a price in `menu.ts` and it updates the menu page, the best sellers
and the structured data together.

### Photos

15 menu photos are AI-generated placeholders. Replace them with real photos
of the dishes, keeping the same file names (JPEG, about 800 × 600, 4:3):

`aloha-cheeseburger`, `americano`, `bacon-cheeseburger`,
`bacon-double-cheeseburger`, `bottled-water`, `cafe-latte`, `cappuccino`,
`caramel-macchiato`, `caramel-matcha`, `cha-yen`, `double-cheeseburger`,
`jasmine-green-tea`, `long-black`, `mocha-latte`, `soda`.

Until then the menu page notes that some photos are illustrative.

The hero has two sizes, `hero-landing.jpg` (1920 wide) and
`hero-landing-1024.jpg` (1024 wide); replace both together.

## Search and link previews

- Each page sets its own title, description and canonical URL at runtime
  (`src/hooks/usePageMeta.ts`), plus schema.org Restaurant data on every page
  and Menu data on `/menu` (`src/data/structuredData.ts`).
- Social link previews (Facebook, Messenger, X) don't run JavaScript, so they
  use the site-wide Open Graph tags in `index.html` and
  `public/images/og-image.jpg` (1200 × 630). There is no per-page preview.
- The structured data leaves out the phone number and Facebook page until
  both are confirmed as real. Add `telephone` and `sameAs` in
  `src/data/structuredData.ts` once they are.
- The canonical origin `https://punta-roj-39-6111.vercel.app` appears in
  `src/data/site.ts` (`url`), `index.html` (`og:image`),
  `public/robots.txt` and `public/sitemap.xml`. Update all four when the site
  moves to its own domain.
- `public/googleefbc15d9800e181b.html` verifies the site in Google Search
  Console. Keep it.
