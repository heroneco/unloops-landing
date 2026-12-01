# Landing walkthroughs

The English and Polish landing pages pair each diagram with one independent recording. Both themes use sample habits and the Unloops language-adjustments revision at app commit `ed4c9c677ab440d8a49e67222bcaba2dc9a7bb1d`.

| Section | App entry | Demo file stem |
| --- | --- | --- |
| Decide | Break habit card → Decide | `choose-next-step` |
| Pause | Break habit card → Pause → I resisted → Save and continue | `take-a-pause` |
| Log a slip | Break habit card → Log slip → Save reset → Back to habits | `log-a-slip` |
| Build a habit | Build tab → Add a reading habit → Mark as done → Streak calendar | `build-a-habit` |

Recordings use the local app in fresh browser contexts seeded with sample data. Requests to external origins and app API routes are blocked during capture. The packaged hero uses the same app snapshot with the landing preview isolation enabled.

Each walkthrough uses a 428 × 780 capture of the app and has a silent looping MP4, a GIF alternate, and a still image for both themes. Dark recordings are in `public/videos/` and light recordings are in `public/videos/light/`. Polish recordings are in `public/videos/pl/dark/` and `public/videos/pl/light/`. New views stay on screen for 1.2 to 3.2 seconds according to the amount of visible text. Screen changes use a 240 ms crossfade and scrolling follows the app’s actual controls. Clip durations range from 17 to 26 seconds. The MP4 content hash versions the recording, poster, and GIF URLs. The wireframe loops the MP4 when it comes into view. Selecting the phone pauses or resumes playback. Reduced-motion mode waits for visitors to start the demo.
