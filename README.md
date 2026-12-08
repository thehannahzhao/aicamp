# AICamp Melbourne: meetup opening deck

An animated 1920×1080 (16:9) React presentation for AICamp Melbourne meetups. It is built on the [AutoDeck](https://github.com/Hundia/AutoDeck) template (MIT).

**Slides:** Opening · 2026 photo recap (2 slides) · Community thank-you · Natural Velocity partnership · Panel (John McGiffin & Nadine "Noodles" Groves) · Tech talks (Vinh Loi Chau, Paul Baker)

## Run it on your laptop

You need [Node.js](https://nodejs.org) 18 or newer, installed once.

```bash
git clone https://github.com/thehannahzhao/aicamp.git
cd aicamp
npm install          # first time only
npm run dev          # live preview → open http://localhost:5173
```

`npm run dev` is the **local preview**. Saving any file reloads the slides right away, so use it while you edit.

### On the night, use the production build (offline-safe)

```bash
npm run build        # outputs dist/
npm run preview      # serves dist/ → open http://localhost:4173
```

Fonts and images are bundled, so the deck needs no internet. Open the URL in Chrome and press **F** for fullscreen.

## Presenting controls

| Key | Action |
|-----|--------|
| → / Space / PageDown / Enter | Next slide (works with clickers) |
| ← / PageUp / Backspace | Previous slide |
| 1–9 · Home · End | Jump to a slide |
| F | Fullscreen |
| M | Reduce motion on/off |
| E | Edit mode |

The control pill in the bottom-right corner hides itself when the mouse is idle. The URL keeps track of the current slide (`#/?s=3`), so a refresh doesn't lose your place.

## Editing content

**Permanent changes:** edit `src/content/events/2026-12-melbourne.ts`. It holds every title, name, photo and logo path. Text in `[square brackets]` is a placeholder.

**Images:** put files in `public/` and point `src` at them, relative to `public/`:

- `public/brand/aicamp-logo.svg`: the official AICamp logo. Until it's there, a text wordmark is shown.
- `public/partners/natural-velocity.svg`: the partner logo.
- `public/photos/2026-recap/…`: recap photos (1–6; the layout adapts to the count).
- `public/people/…`: portraits of the panelists and speakers.

Use `focus: '50% 30%'` on a photo to keep faces in frame.

**Quick edits in the browser:** press **E**, then click any text to type over it, or click any photo or logo to change its path. Edits are saved in that browser only. Click **Export JSON** to save them and copy them back into the event file so they become permanent.

## Monthly reuse

1. Copy `src/content/events/2026-12-melbourne.ts` to a new file, for example `2027-01-melbourne.ts`.
2. Change `id`, `title`, `footer` and the content. Set `hidden: true` on any slide you don't need that month.
3. Register the deck in `src/content/events/index.ts` and set `currentEvent`.
4. Past decks stay available at `#/<id>`, for example `#/2026-12`.

## Brand & motion

- Colours and fonts are set in `src/aicamp/theme.css`. The AICamp blue hex and the typeface (currently Geist) are **stand-ins** until the official brand values are confirmed.
- Reduced motion follows the operating-system setting. It can also be forced with **M** or by adding `?motion=off` to the URL. When it's on, slides use short fades only: no movement, line drawing or looping animation.
- No statistics are included. Only add numbers you can source.

## Project layout

```
src/aicamp/            deck engine: stage, slides, edit mode, motion, theme
src/content/events/    one file per meetup (all copy, photos and logos)
public/                images (logo, partner logo, photos, portraits)
src/engine, src/slides AutoDeck's original engine and generic slides (sample at #/autodeck-sample)
```
