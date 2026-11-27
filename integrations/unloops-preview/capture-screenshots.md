# Genuine application screenshots

The three loop cards use screenshots of the actual Unloops React application at repository commit `0260ff5cbb5f6f96886a723cd63bb789e006dbae` from [heroneco/unloop](https://github.com/heroneco/unloop). They are not generated illustrations, reconstructed HTML, or replacement app screens.

The files live at `public/screenshots/loop/{en,pl,pt-PT,tr}/{light,dark}/{plan,pause,reflect}.webp`. The actual app runs in a 390 by 780 CSS pixel viewport at device scale 2. Each image captures only the relevant native DOM elements, with its original text, colors, spacing, border, and shadow. Sizes vary with the real translated content and are recorded in the manifest. WebP conversion uses quality 94 without resizing or reconstructing the UI.

- Plan captures the bounding-box union of the actual Your triggers and Next helpful action cards, retaining their native gap
- Pause captures only the actual timer circle, including 10:00 and its breathing status
- Reflect captures the actual Pattern and Next move summary card after a sample reset is saved

Plan cards are located through the existing localized `habits.quick.review.triggers` and `habits.form.actions.title` labels and their nearest button ancestors. The timer uses the application's `[data-urge-timer]` attribute. The reflection card uses the localized Pattern label and its nearest section ancestor. Only small native background margins are retained to include the elements' shadows. Setup dates, page headers, navigation, unrelated plan rows, and full-screen app layouts are excluded.

The capture script archives the exact committed source into a separate ignored `.astro/unloops-capture-<commit>` directory and applies the tracked preview isolation patch. Three capture-only changes then allow actual domain commands to write to private memory, allow the real habit detail and urge/reflection routes, and allow habit creation through the original controls. The app's React UI, CSS, fonts, and translations are retained. The script checks the original stylesheet before building.

Every locale and theme starts in a new browser context. Existing application bootstrap keys select its actual translations and theme. The automation creates a Doomscrolling sample with the real setup controls, starts the real timer, and submits a sample reflection using Bad news cycle and Close the app. Native persistent Storage reads/writes and IndexedDB opening are blocked during capture. The local proxy rejects API paths and non-read requests, and the browser rejects external origins. No user data or deployed application is involved.

From the landing repository, run:

```powershell
node scripts/capture-loop-screens.mjs --source "C:/path/to/Unloops" --dependencies "C:/path/to/node_modules"
```

The original Git checkout is read only. Dependencies are reused through a junction, with build caches and PWA output inside the capture stage. The dependency tree must contain the actual app's pinned dependencies, `playwright-core`, and `sharp`.

The script finds an existing Chromium in the user's local Playwright cache. Pass `--browser "C:/path/to/chrome.exe"` to choose another installed executable. It starts and closes its own loopback-only SSR process and local capture wrapper.

To capture again using the existing isolated build:

```powershell
node scripts/capture-loop-screens.mjs --source "C:/path/to/Unloops" --reuse-build
```

`--only en/light` captures one three-image set for diagnosis. A full run regenerates all 24 images and the complete manifest. Failed captures leave a diagnostic screenshot and visible-text log in the capture stage's `.cache` directory.

`public/screenshots/loop/build-info.json` records source and script hashes, the unchanged stylesheet hash, viewport and scale, private sample flow, native element rectangles, screenshot crop bounds, and each image's exact dimensions, size, and SHA-256. The existing `public/unloops-preview` artifact and the original app checkout are not modified.
