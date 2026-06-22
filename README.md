# AnimeWatch.app

A modern anime streaming web app built with **Next.js 16 (App Router)**, **React 19**, and **TypeScript**. Browse ongoing/completed series, search, schedule, watch with multi-server fallback, and track watch history & favorites — all with a clean dark UI.

> **Status:** under active development.

---

## Features

- **Home** — featured hero, ongoing / completed lists, continue-watching, recommendations
- **All Anime** — searchable, sortable (recent / title / score), status-filterable
- **Schedule** — daily tabs (Senin–Minggu) with current-day indicator
- **Genres** — color-coded grid of genres
- **Watch** — multi-server fallback grouped by quality (1080p / 720p / 480p / 360p), episode list with watched / progress indicators, prev/next nav, auto-next episode, history-saved resume position, 10s skip buttons
- **Search** — full-text search via the API
- **History** — local resume for any started anime
- **Favorites** — locally-saved favorite list
- **Persistent state** — zustand + `localStorage` for history / favorites / watched / player settings / theme / search history

---

## Tech Stack

| Layer        | Choice |
| ------------ | ------ |
| Framework    | Next.js 16 (App Router) |
| Language     | TypeScript 5, React 19 |
| Styling      | Tailwind CSS 4, `tw-animate-css`, shadcn/ui base |
| Data         | TanStack Query v5, Axios |
| State        | Zustand (with `persist` middleware) |
| Video        | Native `<video>` + `hls.js` for `.m3u8` + cross-origin `<iframe>` for embed providers |
| Icons        | `lucide-react` |
| Fonts        | `next/font` (Geist Sans / Geist Mono) |

---

## Quick Start

### Prerequisites
- **Node.js 20+**
- **npm / pnpm / yarn / bun**

### Install & run

```bash
# install
npm install

# dev server (http://localhost:3000)
npm run dev

# production build + start
npm run build
npm start

# lint
npm run lint

# typecheck
npx tsc --noEmit
```

### Backend

The frontend talks to an upstream anime API. Default base URL is hard-coded in `src/services/api/apiClient.ts`:

```
https://web-api-hangakun71-gmailcoms-projects.vercel.app
```

The API is a passthrough wrapper around the public `https://www.sankavollerei.com/anime` endpoint and returns the same JSON shape (`/hang/home`, `/hang/schedule`, `/hang/unlimited`, `/hang/anime?slug=...`, `/hang/episode?episodeId=...`, `/hang/server?serverId=...`).

To point to a different backend, edit `API_BASE_URL` in `src/services/api/apiClient.ts`.

---

## Project Structure

```
src/
├── app/
│   ├── (main)/page.tsx          # Home
│   ├── anime/
│   │   ├── page.tsx              # All anime + filter
│   │   └── [slug]/page.tsx       # Anime detail + episodes
│   ├── genres/
│   │   ├── page.tsx              # Genre grid
│   │   └── [genre]/page.tsx      # Genre detail
│   ├── history/page.tsx          # Watch history
│   ├── schedule/page.tsx         # Weekly schedule
│   ├── search/page.tsx           # Search results
│   ├── subscribed/page.tsx       # Favorites
│   ├── watch/[episodeId]/page.tsx# Player + episode list
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Redirect → (main)
│   └── globals.css               # Tailwind base + theme tokens
├── components/
│   ├── AppLayout.tsx             # Sidebar + main + mobile nav shell
│   ├── DesktopSidebar.tsx        # lg+ nav
│   ├── MobileNav.tsx             # Floating glass dock (<lg)
│   ├── Header.tsx
│   ├── HeroBanner.tsx
│   ├── AnimeCard.tsx             # Responsive glassy card
│   ├── EpisodeCard.tsx
│   ├── ContinueWatchingCard.tsx
│   ├── SearchBar.tsx
│   ├── EmptyState.tsx
│   ├── Skeletons.tsx
│   ├── ErrorBoundary.tsx
│   └── ui/                       # shadcn-style primitives
├── hooks/
│   ├── useAnimeQueries.ts        # TanStack Query hooks per endpoint
│   └── useDebounce.ts
├── lib/
│   └── utils.ts                  # cn(), formatSynopsis(), isM3U8(), isMP4()
├── services/
│   └── api/
│       ├── apiClient.ts          # Axios instance
│       ├── animeService.ts       # home / search / schedule / anime / episode / server
│       ├── episodeService.ts
│       ├── playerService.ts
│       └── scheduleService.ts
├── stores/                       # Zustand (persist to localStorage)
│   ├── favoriteStore.ts
│   ├── historyStore.ts
│   ├── playerStore.ts
│   ├── searchStore.ts
│   ├── statsStore.ts
│   ├── themeStore.ts
│   └── watchedStore.ts
├── types/                        # Shared TS types
├── constants/index.ts            # ROUTES, DAYS_OF_WEEK, STORAGE_KEY
├── mocks/                        # Static mock data (genre list)
└── providers/                    # QueryClientProvider wrapper
```

---

## Video Player

The watch page uses a two-mode strategy based on the source URL:

| URL pattern | Renderer | Notes |
| --- | --- | --- |
| ends in `.mp4` | `<video src="..." type="video/mp4">` | Native, supports seek + volume |
| ends in `.m3u8` | `<video>` + `hls.js` (Safari uses native) | Dynamic-imported client-side |
| anything else (e.g. `desustream.info/.../index.php?id=...`) | `<iframe src="...">` with `allow="autoplay; fullscreen; picture-in-picture; encrypted-media"` | Provider is an embed page, not a direct stream |

The default server auto-pick follows `QUALITY_PRIORITY = ["1080p", "720p", "480p", "360p"]` — the first quality with available servers wins. The user can override from the grouped server list on the page.

History is persisted on a 15-second throttle (avoids thrashing `localStorage` while watching). Once `progress ≥ 95 %`, the episode is added to the **Watched** set and (if `autoNext` is on) the next episode is loaded after a 3 s countdown.

The `DesktopSidebar` is automatically hidden on `/watch/*` so the player can use the full viewport width.

---

## Conventions

- **Hooks** must be called unconditionally in the same order every render — never gate a hook behind an early return. (See `src/app/watch/[episodeId]/page.tsx` for the canonical pattern: all `useMemo` / `useEffect` come before the `if (loading) return …` guards.)
- **Images** always use `next/image` with explicit `sizes` when `fill` is set, and `preload` for LCP / above-the-fold.
- **API errors** are surfaced to the UI via empty states + retry buttons; do not silently swallow.
- **Styling** stays on the `bg-white/5 border-white/10 rounded-2xl` glassy recipe defined in `src/app/globals.css` (`--radius: 1rem`, violet primary `#7c5cff`).

---

## Deployment

Easiest: Vercel.

```bash
npm i -g vercel
vercel
```

Vercel auto-detects Next.js 16, sets the build command to `next build`, and serves with the right runtime.

For other targets, run `npm run build` and deploy `.next/standalone` (after enabling `output: "standalone"` in `next.config.ts`).

---

## License

Private / unlicensed — all rights reserved.
