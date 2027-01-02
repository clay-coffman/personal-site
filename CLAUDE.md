# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Stack

- Astro 7 (static output, no SSR), Node 24 (pinned in `.node-version`)
- Tailwind CSS v4 via `@tailwindcss/vite`
- MDX for blog posts (`@astrojs/mdx`)
- TypeScript
- Vanilla `<script>` blocks for interactivity (no React)
- Deployed on Cloudflare Pages (auto-deploy from `main`)

## Commands

```bash
npm install           # install deps
npm run dev           # dev server on :4321 (regenerates sprite first)
npm run build         # static output in dist/
npm run preview       # serve dist/ locally
npm run build:icons   # rebuild public/sprite.svg from icons/
npm run sync-books    # populate src/data/books.json, mirror covers to R2
npm run sync-photos   # populate src/data/photos.json, mirror photos to R2
npm run sync-homelab  # populate src/data/homelab.json from Homepage services.yaml
```

## Bookshelf data flow

The `/bookshelf` page reads `src/data/books.json`. Cover images live in the R2
bucket `personal-site-photos` served at `https://media.about-clay.com/covers/{id}.jpg`
— not committed to the repo. `scripts/sync-books.mjs` pulls a curated Hardcover
list (by slug), uploads any new covers to R2 via `rclone rcat`, orphan-cleans
covers whose IDs have left the list, and writes a `coverUrl` per book into the
metadata JSON.

Flags:
- `--dry-run`  write books.json locally; skip R2 uploads and git
- `--no-push`  commit but do not push

Env (all required):
- `HARDCOVER_API_KEY`, `HARDCOVER_LIST` (see `scripts/lib/hardcover.mjs`)
- `R2_PHOTOS_REMOTE`, `R2_PHOTOS_PUBLIC_URL`

The script compares new JSON against the committed copy before committing, and
pushes with a bot identity.

On the server (`home-1`), the script runs daily via
`personal-site-sync-books.timer`. The repo is cloned at `/opt/personal-site`;
push auth is a per-repo SSH deploy key at `/root/.ssh/personal_site_deploy`
(write access) used via the `github-personal-site` Host alias in
`/root/.ssh/config`.

## Photos data flow

The `/photos` page reads `src/data/photos.json`. Asset bytes are *not* committed —
they live in R2 bucket `personal-site-photos`, served at `https://media.about-clay.com`.
`scripts/sync-photos.mjs` fetches a curated Immich album (by UUID), mirrors new
web-sized JPEGs to R2 via `rclone rcat`, orphan-cleans R2 objects no longer in the
album, and writes the metadata JSON. It needs Immich 3.2 or later (the album's
assets come from `POST /api/search/metadata`; the API key needs `album.read`,
`asset.read` and `asset.view`) and stops without changing anything when the
album is empty or the asset list is incomplete. RAW files are published as
Immich's JPEG preview, unless the album also has a developed JPEG of that shot.
`public/photos-edited/{id}.jpg` overrides a RAW preview with an edited version
(`src/data/photos.ts`); it stops applying once the album has a developed JPEG.

Env vars on home-1: `IMMICH_API_KEY`, `IMMICH_API_URL`, `IMMICH_ALBUM_ID`,
`R2_PHOTOS_REMOTE`, `R2_PHOTOS_PUBLIC_URL`. Runs daily via
`personal-site-sync-photos.timer`.

## Homelab data flow

The `/homelab` page reads `src/data/homelab.json` (services list) plus static
meta (`host`, `blurb`) hard-coded in `src/data/homelab.ts`.
`scripts/sync-homelab.mjs` parses the Homepage dashboard's `services.yaml`
(at `$HOMEPAGE_CONFIG_DIR/services.yaml` on cloud-hil-1) and writes the JSON.

Only services explicitly flagged `public: true` in the YAML are exported to
the site — default is to stay private. The sync also honors two custom keys
Homepage itself ignores: `upstream: <url>` (shown as a secondary "upstream →"
link) and `tags: [..]` (rendered as a tech-stack row). Sections become
`category`.

Env on cloud-hil-1: `HOMEPAGE_CONFIG_DIR` (required). Expected to run daily
via `personal-site-sync-homelab.timer`.

### Adding a new dynamic content source

To add another external content source (e.g., photos from Immich, podcasts):

1. Add `scripts/sync-X.mjs` modeled on `sync-books.mjs`: fetch from source →
   write `src/data/X.json` (+ assets in `public/X/` if applicable).
2. Diff new JSON against the committed copy before writing; orphan-clean
   assets whose IDs are no longer in the new set.
3. Commit as a bot identity; push with rebase-on-conflict retry.
4. Wire it to a `personal-site-sync-X.{service,timer}` pair on the host where
   the data source lives (typically `cloud-hil-1`). See the books timer for
   the unit file shape.

## File structure

```
src/
├── pages/                   file-based routing
│   ├── index.astro          homepage
│   ├── bookshelf.astro
│   ├── experience.astro
│   ├── photos.astro
│   ├── projects.astro
│   ├── subscribe.astro
│   ├── rss.xml.ts
│   └── writing/
│       ├── index.astro      listing
│       └── [...slug].astro  individual post
├── components/              Astro components (vanilla <script> islands where needed)
├── content.config.ts        zod schema for blog collection
├── content/blog/*.mdx       blog posts (collection still named "blog" internally)
├── data/
│   ├── profile.ts           static profile data (homepage)
│   ├── books.json           generated by sync-books.mjs (committed)
│   ├── photos.json          generated by sync-photos.mjs (committed)
│   └── homelab.json         generated by sync-homelab.mjs (committed)
├── layouts/
│   ├── BaseLayout.astro     HTML shell; requires title + description props
│   └── BlogPostLayout.astro
├── lib/                     cn.ts (clsx+tw-merge), cdnImage.ts (R2 srcset helpers)
└── styles/app.css           Tailwind @theme + custom @utility rules
public/
├── favicon.svg
├── _headers                 Cloudflare Pages cache-control overrides
├── _redirects               Cloudflare Pages redirects (e.g. /blog → /writing)
├── robots.txt
└── sprite.svg               generated by scripts/build-icons.mjs
scripts/
├── build-icons.mjs          builds public/sprite.svg from icons/ SVGs
├── sync-books.mjs           Hardcover → books.json + covers in R2
├── sync-photos.mjs          Immich album → photos.json + photos in R2
└── sync-homelab.mjs         Homepage services.yaml → homelab.json
icons/                       source SVGs for the sprite sheet
```

## Conventions

- **Design**: paper and ink. Nanum Myeongjo (serif) carries the text; Instrument
  Sans handles nav, dates, and labels; one muted clay accent (`--color-accent`)
  for hover, the current page, and small marks. Narrow reading column by
  default; `BaseLayout width="wide"` for the bookshelf and photo grids.
- **Styling**: Tailwind v4. Colors and fonts are `@theme` tokens in
  `src/styles/app.css` (`paper`, `ink`, `ink-soft`, `muted`, `rule`, `accent`);
  type scale is custom `@utility` rules (`text-title`, `text-heading`,
  `text-subhead`, `text-lede`, `text-small`, `text-label`). Base element styles
  live in `@layer base` so utilities can override them. Dark mode overrides the
  color tokens under `prefers-color-scheme`; no JS toggle.
- **Hyphens**: Nanum Myeongjo draws `-` and `–` as wide Korean-style dashes, so
  `app.css` defines a "Myeongjo Hyphen" face that takes just those characters
  from Instrument Sans. Keep it first in `--font-serif`.
- **Icons**: add an SVG to `icons/`, rebuild the sprite with
  `npm run build:icons`, consume via `<Icon name="your-icon" />` which emits
  `<svg><use href="/sprite.svg#id" /></svg>`.
- **Interactivity**: prefer vanilla `<script>` blocks inside Astro components
  over React islands. Example: the photo lightbox in `pages/photos.astro`.
- **SEO**: every page goes through `BaseLayout.astro`, which enforces `title`
  and `description` props at the type level. Canonical, OG, Twitter, and
  sitemap are handled there.
- **Positioning**: the site presents Clay as Head of Product at CarePilot.
  `src/data/profile.ts` mirrors LinkedIn (roles, dates, wording); change both
  together. Projects is one plain page linked from the footer, not the nav.
  There is no Homelab page; `homelab.json` and its sync script remain unused.
- **Writing**: the `/writing` pages and RSS still build, but nothing links to
  them until there is a post on healthcare or AI in medicine. A post with
  `unlisted: true` is built at its address and left out of the listing and
  RSS. Re-add "Writing" to `SiteHeader.astro` with the first such post.
- **Blog**: drafts (`draft: true` in frontmatter) are visible in dev, hidden
  in prod. RSS at `/rss.xml`. Syntax highlighting via Shiki dual-theme.
- **Fonts**: self-hosted via `@fontsource` packages, imported in
  `BaseLayout.astro`.

## Deployment

Cloudflare Pages builds on push to `main`:
- Build command: `npm run build`
- Output dir: `dist`
- Node version: pinned via `.node-version`

Cache-Control overrides live in `public/_headers`.
