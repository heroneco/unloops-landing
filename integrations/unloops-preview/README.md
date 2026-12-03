# Real Unloops application preview

The landing page embeds a packaged build of the real Unloops application. Its source is [heroneco/unloop](https://github.com/heroneco/unloop) at repository commit `02e4ef5696492032bed2af70857b6a06efdca21f`.

`preview-mode.patch` preserves the minimal runtime changes needed to constrain that application inside the landing-page iframe. The original React components, route screens, CSS, fonts, images, and form interactions are reused. There is no replacement application UI or screenshot sequence.

## Source scope

The patch changes these existing application files:

- `src/lib/appRepository.ts`
- `src/router.tsx`
- `src/routes/__root.tsx`
- `src/components/habit/QuickSetup.tsx`
- `src/components/habit/HabitForm.tsx`
- `src/components/ui/drawer.tsx`

It adds:

- `src/lib/landingPreview.ts`
- `src/lib/memoryPreviewRuntime.ts`
- `src/lib/landingPreview.test.ts`

Build-only Vite and Vitest configuration changes, dependencies, environment files, generated outputs, and unrelated uncommitted application changes are excluded. The original application checkout and deployed production application are unchanged.

## Preview boundary

The actual application opens its Habits screen with zero habits, using the current landing-page theme and either English or Polish. Portuguese and Turkish landing pages omit the interactive preview. Preview-only in-memory defaults mark the welcome flow as already completed, so visitors see the genuine empty Habits interface immediately. Visitors can enter Add habit, choose an existing focus area and habit suggestion, and customize the real form. The existing Quick start and Start this habit actions signal the preview limit before the first habit creation runs. This is a semantic save boundary, not a tap counter.

The preview router uses memory history beginning at `/habits?type=bad`, so its real route screens work inside a static iframe artifact. Navigation is limited to `/`, `/onboarding`, `/habits`, `/habits/new`, `/habits/new/choose`, and `/habits/new/manual`. Attempts to leave that flow signal the limit and are blocked. Once locked, the last application screen stays in place.

The landing page owns the lock overlay and the Open Unloops and Restart preview actions. Restart uses a new preview session and iframe navigation, resetting the application's memory state to the empty Habits screen in the current landing-page theme and selected landing-page language, even if a visitor changed language using the application's own controls. The production URL remains `https://app.unloops.org/`.

The phone also contains a server-rendered, themed loading skeleton with localized status copy. Its static shapes are decorative and noninteractive. The real iframe stays hidden, inert, and outside the accessibility tree until its validated ready message arrives. Loading ends only after the actual preview repository initializes, the application's existing language provider renders the requested translations, fonts settle, and two render frames complete. The normal application has no new readiness delay. Unmounting or initialization failure cannot announce ready. Existing retry and no-JavaScript app links remain available.

## Isolation and communication

The preview-only build flag is `VITE_LANDING_PREVIEW_BUILD=1`. Its first head script installs private, in-memory `localStorage` and `sessionStorage` replacements before theme, language, hydration, or repository initialization. It never reads existing stored values. Each fresh memory map seeds `unloop:v1:onboardingComplete` as `true`, `unloop:v1:theme` from the validated landing theme, and `unloop:v1:language` from the validated landing locale, using the deployed application's existing keys. The application's original language initialization, translations, and language controls remain unchanged. It also marks `unloops:daily-recap-last-shown` as the previous local calendar day so an automatic recap dialog does not obscure the initial empty Habits screen. No habit records are seeded or retained. The real `LocalStorageRepository` reads this private memory state, while defensive mutation methods cannot persist habits. IndexedDB migration, shadow persistence, notification startup, and service-worker handling are skipped in preview mode.

Dedicated preview builds use the preview repository boundary from the first server and client render, so the normal storage-upgrade boundary never mounts. Existing application drawers also bypass that migration boundary in preview mode. Their content, controls, and styles remain the real application components. Normal builds keep their original migration and drawer behavior.

Preview configuration uses `landingPreview=1`, an exact HTTP or HTTPS `previewParent` origin, a UUID `previewSession`, `previewLanguage`, and `previewTheme`. The locale accepts only primitive `en`, `pl`, `pt-PT`, and `tr` values, defaulting missing or unsupported values to English. The theme accepts only primitive `light` and `dark`, defaulting missing or unsupported values to dark. Only the origin, session, original landing language, and latest synchronized theme configuration can survive a same-origin iframe reload through `window.name`. Habit state and internal language changes do not survive. New URL parameters take precedence on restart. Missing or malformed origin or session configuration in a preview build leaves the application isolated and inert.

Messages use channel `unloops:landing-preview`, version `1`, and the current session. The child sends `ready` and `limit-reached`, with `habit-save` or `navigation` as the limit reason and the current document language. Both directions validate the exact origin, window source, channel, version, and session. No wildcard target origin or cross-origin iframe DOM access is used.

The landing layout emits `unloops:theme-change` with a primitive `light` or `dark` theme. The parent forwards it as a validated `set-theme` command and also sends the current theme on connect and ready to cover load timing. The child uses its existing `saveThemePreference` and `applyThemePreference` helpers against private memory. This updates the real application immediately without navigating, restarting, clearing drafts, or releasing the preview lock. Normal application theme handling remains unchanged.

When preview mode and its build flag are absent, the application retains its normal repository, browser history, navigation, storage, and save behavior.

## Apply and verify

Use a new, clean application checkout at the exact commit above. Do not apply the patch over the separate application checkout containing uncommitted work.

From that clean application checkout:

```powershell
git apply --check ../../integrations/unloops-preview/preview-mode.patch
git apply ../../integrations/unloops-preview/preview-mode.patch
npm ci
npm run typecheck
npm test -- src/lib/landingPreview.test.ts --configLoader native
```

The relative patch path above assumes the clean checkout is inside this landing repository's `.astro` directory. Otherwise, supply the absolute patch path.

Build the patched application with `VITE_LANDING_PREVIEW_BUILD=1`, `UNLOOPS_DEPLOY_TARGET=node`, and Vite base `/`. Keeping the router base at `/` preserves the production application's route behavior. If dependencies are reused through a read-only junction, use the native config loader and keep build caches and PWA output inside the staging checkout.

After the real application build, run this command from the landing repository to capture its `/habits?type=bad` server-rendered document and package only the application client assets:

```powershell
node scripts/package-app-preview.mjs .astro/unloops-embed-source
```

The packager writes `public/unloops-preview`, rewrites asset URLs into that namespace, excludes backend and service-worker output, and adds a restrictive CSP. `connect-src 'none'` blocks API connections, and `form-action 'none'` blocks native form submissions. Its `build-info.json` records the source commit and hashes of packaged files.

Verification performed for this patch:

- Application TypeScript check passed
- All 24 focused preview tests passed
- The patch was verified against the repository commit
- All nine patched runtime and test files matched staging after patch application

The tests cover inactive normal mode, memory-only storage, theme and dismissed-welcome preview defaults on initial load and restart, the private recap preference, all four landing locales, original-locale restoration, malformed-locale fallback, malformed-request isolation, retained configuration, origin and session validation, readiness messages, deferred initialization and font/render completion, readiness cancellation and failure, live theme updates with draft and lock preservation, malformed-theme rejection, save interception, route guards, and defensive repository mutation blocking. Landing protocol tests also verify locale and theme URL parameters and primitive-only validation.
