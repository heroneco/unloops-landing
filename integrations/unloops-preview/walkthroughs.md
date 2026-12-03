# Landing walkthroughs

The English and Polish pages pair each walkthrough with a single screenshot in light and dark mode. The screenshots show the current app interface, from the same source revision as the hero preview, with sample habits used for illustration.

| Section | App entry | Demo file stem |
| --- | --- | --- |
| Break a habit | Break tab → Add habit → Choose a category | `break-a-habit` |
| Take a pause | Break habit card → Pause → Start the timer → Adjust the optional rating after resisting | `take-a-pause` |
| Log a slip | Break habit card → Log slip → Select a trigger and an action → Save | `log-a-slip` |
| Build a habit | Build tab → Add habit → Choose a category | `build-a-habit` |

Screenshots use fresh browser contexts and synthetic habit data. External requests and app API routes are blocked during capture. Focus outlines are suppressed in the capture browser only. The interactive hero preview starts empty.

Each walkthrough uses a lossless 828 × 1792 WebP screenshot of a 414 × 896 viewport. The English dark screenshots are in `public/videos/` and light screenshots are in `public/videos/light/`. Polish screenshots are in `public/videos/pl/dark/` and `public/videos/pl/light/`. The landing page theme selects the corresponding screenshot.
