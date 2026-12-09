# Design notes

Homepage-only look at the three reference sites, plus the media that actually shipped. Confirmed means seen in a live fetch or a file we downloaded. Inferred means reasoned from that evidence.

## Assumptions

The sites are visual references. Their words, marks, and footage are not reused. Public EdgeSync copy comes from the landing-page document.

## References

### Helsing — https://helsing.ai/ — Inferred

The fetched page is a dark, sparse product statement: one responsibility line, a short description, no feature grid. We took the quiet type and the short pre-release disclaimer, not their copy.

### Saronic — https://www.saronic.com/ — Inferred

The fetched page leads with one large headline over what their own marketing presents as a full-bleed hero, then a dual-use split. We took the full-viewport silent video, one headline, two calls to action, and a scrim. We did not take maritime-superiority language.

### Hadrian — https://www.hadrian.co/ — Inferred

The fetched page groups the offer into a few tight blocks and repeats a closing line. We took three offering cards (defense, industrial, maritime) and a closing band. We did not take the repeated slogan.

Breakpoints were not measured in a browser on those origins. EdgeSync uses a desktop width, a stacked tablet layout, and a 390px phone layout.

## Media shortlist

Paid libraries were not downloaded. Pexels pages returned a Cloudflare challenge to this environment, so those files are not in the repo.

| Use | Shortlist | Shipped |
| --- | --- | --- |
| Homepage hero | Pexels 36030226 (Earth, 10s, Nicola Narracci), 25906426 (ocean), 35239446 (naval vessel, Beata L.). Artgrid and Pond5 were not reachable without an account. | Wikimedia `Animation_of_Rotating_Earth_at_Night.webm` (30s, 1080p) then the 480p transcode of `Container_ship.webm` (Jan Ainali, CC BY-SA 4.0). Crossfade over 10 seconds. Two earlier clips that carried an UNCLASSIFIED sensor HUD were replaced. |
| Defense / sea still | Getty and Shutterstock not downloaded. DVIDS not fetched. | Unsplash sea still, credit in the footer. |
| Industrial still | Adobe Stock not downloaded. | Unsplash plant still. |
| Portraits | Unsplash professional photos, saved as placeholder files. | `public/images/p-*.webp`. Alt text says placeholder. |
| Blog card | NASA and Unsplash Earth imagery. | Unsplash Earth still. |
| AI animation | Envato not downloaded. | Not used. The hero motion is the two-clip crossfade plus a small three.js star field. |

## Motion

Confirmed in this codebase, not on the reference sites: 10 second linear crossfade, plays once per loop, reduced motion shows the poster only and does not start AstraField. Scroll reveals are 0.6s, once, about 20 percent in view.
