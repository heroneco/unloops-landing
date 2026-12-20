# Unloops landing

A single-page Astro landing site for Unloops, styled with Tailwind CSS. Includes the actual Unloops app in an isolated preview iframe, responsive layouts, and an accessible PWA install guide.

## Run locally

```sh
npm install
npm run dev
```

Build the static site with `npm run build`. The English entry point is `src/pages/index.astro`, the shared page is `src/components/LandingPage.astro`, and the document layout is in `src/layouts/Layout.astro`.

The development server runs in the background, following `AGENTS.md`. Manage it with `npm run dev:status`, `npm run dev:logs`, and `npm run dev:stop`. Node 22.23.4 or newer is required.

This repository uses Astro 7 and Tailwind 4 with `@tailwindcss/vite`. The older `@astrojs/tailwind` integration only supports Astro 3–5 and Tailwind 3. The Tailwind configuration is loaded through `src/styles/global.css`.

Set `SITE_URL` to the landing page's deployed URL when building to generate canonical and OpenGraph URL metadata. The landing page layout uses no external fonts, analytics, or icon packages.

The hero phone uses a 400 × 711 viewport and embeds the real application's compiled client, including its original components, styles, router, onboarding, and habit setup. It is pinned to repository commit `127f6a4db1d79d8a93e12123308968292853e9e2`. The client is checked into `public/unloops-preview`, so a normal landing build needs no app checkout, backend, or credentials. This snapshot does not automatically update when the public app changes.

The demo starts with a phone habit to change and a reading habit to build, localized to the current page. Visitors can start or extend a pause, try guided breathing, log a slip and mark reading done. The sample data lives only in the preview’s memory. Creating a personal habit or leaving the allowed routes offers a fresh start in the full app. Restart resets both examples.

`src/components/EmbeddedAppPreview.astro` owns the iframe and overlay. The bridge validates the sender's origin, frame, protocol, and session. There are no cross-origin DOM reads or tap counters. The preview replaces storage with private memory before app initialization and disables persistence, authentication, backups, notifications, and service workers. Its content security policy blocks network connections. Normal application behavior and the separate app checkout are unchanged.

The minimal app integration patch and refresh instructions are in [integrations/unloops-preview/README.md](integrations/unloops-preview/README.md). Run `npm run preview:refresh -- --source "path/to/unloop"` to rebuild from that Git checkout's pinned commit. The refresh uses a separate workspace staging directory and never edits the source checkout. `PUBLIC_UNLOOPS_PREVIEW_URL` can instead target a hosted app build with the same preview bridge. An ordinary public app URL without that bridge will remain gated rather than exposing an unlimited preview.

Run `npm test` for message validation and packaged asset integrity checks. Overlay copy follows the embedded application's selected language.

The landing page has complete English, Polish, European Portuguese, and Turkish versions at `/`, `/pl/`, `/pt/`, and `/tr/`. The header and footer language links work without JavaScript and mark the current language. Below 768px, the header shows just the current language in a disclosure with all four language options. It supports keyboard activation, Escape, and dismissal by clicking outside. Each page has translated copy, image descriptions, accessibility labels, document language, and metadata. Translations live in `src/lib/landing-copy.ts` and the routes share one page component. Each preview opens in the page’s language. The collaboration section is available in all four languages.

Language pages are prerendered and use Astro's built-in prefetching to warm the other translations after page load. The header reserves the theme toggle's slot before JavaScript runs and gives translated desktop CTAs stable dimensions. At 768px and above, a themed skeleton covers the phone until the embedded app is ready. On mobile the frame loads only after the visitor opens the full-screen demo. Closing and reopening it on the same page preserves the in-memory session. An open demo survives rotation. When switching between embedded and expanded layouts, browsers without support for state-preserving DOM moves restart the embedded session.

The hero presents a short headline, the existing highlight treatment, and a single link to the walkthroughs. Body copy uses 16-18px text and supporting information uses 12-14px, including mobile layouts. On mobile the navbar has one row containing the wordmark, language dropdown, and theme toggle. Visitors can open the app from the hero, below the walkthrough or at the closing invitation. Main headings, fonts, and the color palette retain their existing design.

The landing palette uses warm cream paper, the app's blue action buttons, a soft sky-blue headline highlight, and green accents in light mode. Dark mode uses charcoal paper `#1f1d1a`, warm card surfaces `#2b2824`, cream text, blue buttons, a deep blue headline highlight, and soft green accents. Bold borders and hard shadows keep the neo-brutalist treatment visible in both themes.

The comparison follows the hero. At 768px and above, the four walkthrough steps share one phone beside the step list. Each step has its own onboarding-style background. A signpost represents choosing a habit, a breeze suggests pausing, a notebook and pencil represent logging a slip, and new shoots represent building a habit. Select a step to see its localized screenshot in the current theme. On smaller screens, swipe between steps or use the previous and next buttons under the phone. See [the walkthrough sources](integrations/unloops-preview/walkthroughs.md).

The light and dark themes follow the visitor's system preference until they use the navbar toggle. Their choice is saved locally as `unloops-theme`. The toggle still works when browser storage is unavailable. Theme changes also update the embedded application live through the validated preview bridge, preserving its current screen, draft, and lock state. The app uses its original theme helpers against private memory storage. Cards and buttons use bold borders and offset shadows in both themes.

The original wordmark and oo mark live in `public/logos`. The five illustrations in `public/illustrations` are hand-drawn by Eylem. They are copied from the supplied artwork without altering the source files. The chrysalis drawing comes from `b2bbac6e-a307-48ae-8fe7-a4e0d5114aed.png` in the supplied drawings folder. Illustration framing is handled in CSS.

All links to [the Unloops app](https://app.unloops.org/) open in a new tab, including preview completion and no-JavaScript links. The hero states that Unloops is free. Eylem's name in the illustration credit links to [her Instagram profile](https://www.instagram.com/graphik_hekate/), also in a new tab.
