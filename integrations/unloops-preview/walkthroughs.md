# Landing walkthroughs

Each desktop walkthrough shows one app screenshot in the page's language and theme. The images use the same phone proportions as the interactive hero preview.

| Section | App entry | Demo file stem |
| --- | --- | --- |
| Break a habit | Break tab → Add habit → Choose a category | `break-a-habit` |
| Take a pause | Break habit card → Pause → Start the timer | `take-a-pause` |
| Log a slip | Break habit card → Log slip → Select a trigger | `log-a-slip` |
| Build a habit | Build tab → Add habit → Choose a category | `build-a-habit` |

The Polish walkthroughs use the local Unloops build based on `46164c2` with the updated “Trudny moment” label. The first three screenshots follow “Objadanie się” from habit selection through the pause and difficult-moment form.

The Turkish walkthroughs use the same local Turkish app changes as the interactive preview. Both themes follow “Yatakta telefon kullanmak” through a pause and the difficult-moment form, then select “Okuma” as a new habit. The form uses a 480 × 853 viewport to show both follow-up actions.

Screenshots use fresh browser contexts and sample habit data. External requests and app API routes are blocked during capture. Focus is cleared before each capture. The interactive hero preview starts empty.

Each walkthrough uses a lossless 800 × 1422 WebP. The standard viewport is 400 × 711. The Polish difficult-moment form uses 450 × 800 to show both its triggers and the first two follow-up choices. The English dark screenshots are in `public/videos/` and the light screenshots are in `public/videos/light/`. Polish, Portuguese, and Turkish screenshots are in the `pl`, `pt`, and `tr` directories under `public/videos/`, each with a `dark` and `light` subdirectory.
