# HungryTo UI pass

Tools applied: Impeccable (craft floor + detector), Emil Kowalski's design-engineering rules,
taste-skill (hover/motion/photo rules), Playwright (browser tests).

## Fixed
- Cuisine tiles on Home pointed at images.unsplash.com, which the site's own CSP blocks, so they
  never loaded. They now use the bundled photo.
- Every dish and restaurant showed the identical photo. Each now shows a different part of the
  photo (`crop()` in `src/data/images.js`). Real photo for an item: put it in `public/`, map it in
  `images.js`, and it is used uncropped.
- Navigation waited 380 ms for a wipe, then faded in over 900 ms (blank screen ~1.3 s). Now instant
  with a 220 ms fade.
- Logo intro was cut off abruptly at 1.7 s. It now plays once per session, ~1.5 s, and fades out.
- Scroll reveal was 0.9 s with blur; now 380 ms fade and rise.
- Removed 3D tilt/glare (`Tilt.jsx` is a plain card now; same props, imports unchanged).
- Bounce easing replaced with exponential ease-out.
- Buttons press (scale .97), cards lift 2 px on hover, photos zoom 3% inside their frame.
- Glow shadows removed, one elevation style, visible focus rings, tabular numbers, balanced headings.
- `prefers-reduced-motion` support (no intro, no travel).

## Added
- `src/polish.css`: all overrides in one file. Delete the import in `main.jsx` to revert the look.
- `tests/e2e/ui.spec.js` + `playwright.config.js`: `npx playwright install chromium`, then `npm run test:e2e`.

## Deliberate choices you can undo
- Section eyebrow labels above headings are hidden (one rule in `polish.css`: `.ht-eyebrow, .sec > .wrap > .eyebrow`).
- Fonts are unchanged (Cormorant Garamond + Inter). Impeccable flags Inter as overused; swapping is your call.
