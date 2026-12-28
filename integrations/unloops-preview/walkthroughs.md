# Landing walkthroughs

Each mobile and desktop walkthrough shows one real app screen in the page's language and theme. The screenshots use [Unloops cb77843](https://github.com/heroneco/unloop/commit/cb77843d2fb64083483c0a62d640a0349036306e). The interactive hero uses [Unloops 133a76f](https://github.com/heroneco/unloop/commit/133a76ff3ed928dd1712d08f334017212602a119) and starts with the same phone and reading habits as the walkthrough.

The walkthroughs follow the same example in English, Polish, European Portuguese and Turkish. Someone who uses their phone in bed tries reading two pages before sleep.

| Section | Screen to capture | File stem | Viewport |
| --- | --- | --- | --- |
| Break a habit | Select Phone in bed from the phone and scrolling suggestions | `break-a-habit` | 420 × 747 |
| Take a pause | Open `/breathe`, start Box breathing, and capture the inhale with 2 seconds left | `take-a-pause` | 400 × 711 |
| Log a slip | Select late-night boredom and the plan to read two pages | `log-a-slip` | 450 × 800, or 480 × 853 in Turkish |
| Build a habit | Select Reading from the learning suggestions | `build-a-habit` | 400 × 711 |

Use a fresh, disposable browser context for each capture with only localized sample data. If the sample triggers a storage upgrade, complete it inside that single-tab test context before selecting the walkthrough state. Block external requests and app API routes and clear focus before capture. The slip form uses a wider viewport to keep the selected next step visible above the action bar.

Save each phone screen as a lossless 800 × 1422 WebP. English dark files go in `public/videos/` and English light files in `public/videos/light/`. Other languages use `public/videos/{pl,pt,tr}/{light,dark}/`.

The phone frame uses the same aspect ratio on every slide. `HabitScreenshot.astro` reuses the first capture’s localized Back button on the slip and build screens. Keep the top 10% of the leftmost 32% clear of other content on those screens. The slip screen keeps its own help button. Breathe shows the full app header, timer and bottom navigation without any overlays, including in the enlarged view.
