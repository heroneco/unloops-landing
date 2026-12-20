# Landing walkthroughs

Each mobile and desktop walkthrough shows one real app screen in the page's language and theme. The screenshots and interactive hero use [Unloops 127f6a4](https://github.com/heroneco/unloop/commit/127f6a4db1d79d8a93e12123308968292853e9e2). The hero starts with the same phone and reading habits as the walkthrough.

The walkthroughs follow the same example in English, Polish, European Portuguese and Turkish. Someone who uses their phone in bed tries reading two pages before sleep.

| Section | Screen to capture | File stem | Viewport |
| --- | --- | --- | --- |
| Break a habit | Select Phone in bed from the phone and scrolling suggestions | `break-a-habit` | 420 × 747 |
| Take a pause | Choose 6 on the acorn scale before starting a reset | `take-a-pause` | 400 × 711 |
| Log a slip | Select late-night boredom and the plan to read two pages | `log-a-slip` | 450 × 800, or 480 × 853 in Turkish |
| Build a habit | Select Reading from the learning suggestions | `build-a-habit` | 400 × 711 |

Use a fresh, disposable browser context for each capture with only localized sample data. If the sample triggers a storage upgrade, complete it inside that single-tab test context before selecting the walkthrough state. Block external requests and app API routes and clear focus before capture. The slip form uses a wider viewport to keep the selected next step visible above the action bar.

Save each phone screen as a lossless 800 × 1422 WebP. English dark files go in `public/videos/` and English light files in `public/videos/light/`. Other languages use `public/videos/{pl,pt,tr}/{light,dark}/`.

The phone frame uses the same aspect ratio on every slide. `HabitScreenshot.astro` reuses the first capture’s Back button for each language and theme. Keep the top-left 32% of the width and 9.7% of the height clear of other content when recapturing. Check this area against the longest translated button and the top of the slip form.
