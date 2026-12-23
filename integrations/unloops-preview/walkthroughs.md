# Landing walkthroughs

Each mobile and desktop walkthrough shows one real app screen in the page's language and theme. The screenshots and interactive hero use [Unloops cb77843](https://github.com/heroneco/unloop/commit/cb77843d2fb64083483c0a62d640a0349036306e). The hero starts with the same phone and reading habits as the walkthrough.

The walkthroughs follow the same example in English, Polish, European Portuguese and Turkish. Someone who uses their phone in bed tries reading two pages before sleep.

| Section | Screen to capture | File stem | Viewport |
| --- | --- | --- | --- |
| Break a habit | Select Phone in bed from the phone and scrolling suggestions | `break-a-habit` | 420 × 747 |
| Take a pause | Choose Take a breath, go to Before you start, and select 6 on the acorn scale | `take-a-pause` | 400 × 711 |
| Log a slip | Select late-night boredom and the plan to read two pages | `log-a-slip` | 450 × 800, or 480 × 853 in Turkish |
| Build a habit | Select Reading from the learning suggestions | `build-a-habit` | 400 × 711 |

Use a fresh, disposable browser context for each capture with only localized sample data. If the sample triggers a storage upgrade, complete it inside that single-tab test context before selecting the walkthrough state. Block external requests and app API routes and clear focus before capture. The slip form uses a wider viewport to keep the selected next step visible above the action bar.

Save each phone screen as a lossless 800 × 1422 WebP. English dark files go in `public/videos/` and English light files in `public/videos/light/`. Other languages use `public/videos/{pl,pt,tr}/{light,dark}/`.

The phone frame uses the same aspect ratio on every slide. `HabitScreenshot.astro` takes Back from the first capture and Get help now from the pause capture in the current language and theme. The pause and slip screens share both controls, including in the enlarged view.

Keep the top 10% of the screen clear of other content in the leftmost 32% and, for pause and slip, the right half. The help crop moves up 0.7% to align with Back. After each refresh, compare both headers at the same display size and check that the longest labels and the slip title fit.
