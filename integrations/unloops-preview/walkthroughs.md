# Landing walkthroughs

Each desktop walkthrough shows one real app screen in the page's language and theme. The screenshots and interactive hero use [Unloops d4c2240](https://github.com/heroneco/unloop/commit/d4c22400f4e8be9b5ce09262f853d76fc538db06). The hero starts empty so visitors can choose a first habit.

The walkthroughs follow the same example in English, Polish, European Portuguese and Turkish. Someone who uses their phone in bed tries reading two pages before sleep.

| Section | Screen to capture | File stem | Viewport |
| --- | --- | --- | --- |
| Break a habit | Select Phone in bed from the phone and scrolling suggestions | `break-a-habit` | 420 × 747 |
| Take a pause | Choose 6 on the acorn scale before starting a reset | `take-a-pause` | 400 × 711 |
| Log a slip | Select late-night boredom and the plan to read two pages | `log-a-slip` | 450 × 800, or 480 × 853 in Turkish |
| Build a habit | Select Reading from the learning suggestions | `build-a-habit` | 400 × 711 |

Use fresh browser contexts with localized sample data. Block external requests and app API routes and clear focus before capture. The slip form uses a wider viewport to keep the selected next step visible above the action bar.

Save each phone screen as a lossless 800 × 1422 WebP. English dark files go in `public/videos/` and English light files in `public/videos/light/`. Other languages use `public/videos/{pl,pt,tr}/{light,dark}/`.
