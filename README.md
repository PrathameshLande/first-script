# First Script

A weekly practice in emerging-biopharma commercial analytics, by Prathamesh Lande.

This is a plain static site (HTML/CSS/vanilla JS, no build step, no framework)
rebuilt from an earlier Claude Artifact version so it can be deployed and
owned independently on GitHub Pages.

## What's here

```
index.html            Home page: story, method, analytical lenses, case files
case-01-cogent.html   Case 01: Cogent Biosciences (bezuclastinib + sunitinib, GIST)
limitations.html      Data sources, what the practice can/can't answer, and the
                       "this is a learning practice" note
assets/
  styles.css           All shared design tokens, layout, and component styles
  main.js              Shared helpers (accordion wiring, scrollspy, the one
                       scroll-triggered reveal)
```

Every page links to `assets/styles.css` and `assets/main.js`, then wires up
its own specific interactions (accordions, the pricing-ladder chart, the
year-select chart, the can/can't tabs) in a small inline `<script>` at the
bottom of that page. Nothing is hidden in a build step: view-source on any
page shows exactly what runs.

## Preview it locally

No install needed, it's just files. From this folder:

```
python3 -m http.server 8000
```

Then open `http://localhost:8000` in a browser.

## Deploy on GitHub Pages

1. Create a new **public** repo on GitHub (a name like `first-script` or
   `biopharma-first-script` both work fine, it doesn't have to match the
   folder name here).
2. Push this folder's contents to that repo's `main` branch:
   ```
   git init
   git add .
   git commit -m "First Script: initial static site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub, go to the repo's **Settings → Pages**.
4. Under "Build and deployment", set **Source** to "Deploy from a branch",
   branch `main`, folder `/ (root)`. Save.
5. GitHub gives you a URL like `https://<your-username>.github.io/<repo-name>/`
   within a minute or two. That's the link to use on LinkedIn and your resume.

A custom domain is a later, optional step (Settings → Pages → "Custom
domain"), not needed to go live.

## Adding next week's case

1. Copy `case-01-cogent.html` as a starting template for structure (the
   `:root` tokens, nav, section rhythm, and script wiring patterns all carry
   over).
2. Add a new entry to the case grid in `index.html` (`<div class="case-grid">`),
   following the existing card's markup, with its own mini pricing-ladder
   preview bars.
3. Keep the per-case "Limitations & assumptions" section at the end of the
   new case page; it's now a standing part of the format, not a one-off.

## Design notes (so you can explain this, not just show it)

- Rebuilt off the original Design-canvas version by hand, no automated
  converter, every interaction re-implemented in plain JS: accordions use a
  CSS grid-rows trick for the open/close animation (`grid-template-rows: 0fr`
  to `1fr`), not a JS height measurement.
- The home page's case card replaced a stock photo with a small reused slice
  of the real pricing-ladder chart from the case page itself, so the card is
  made of the site's own real data rather than decoration.
- Motion is deliberately restrained: the one recurring flourish is the small
  teal underline drawing in under the "First Script" wordmark on each page.
  Everything else that moves does so in response to a click (accordions,
  chart toggles, tab switches), not on a timer or a scroll trigger. The one
  exception is the pull-quote block on the home page, which fades in once on
  scroll. Headlines and body copy are never staged behind an entrance
  animation, so the page is complete on first paint, including for a
  link-preview crawler that doesn't run JavaScript or wait for animations.
