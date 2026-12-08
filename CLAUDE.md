# CLAUDE.md

AICamp Melbourne meetup deck. React + Vite + Framer Motion, on a fixed 1920×1080 stage. It is built from the AutoDeck template.

- Content lives only in `src/content/events/*.ts`. Slide components (`src/aicamp/slides/`) never hard-code copy.
- Every visible string is wrapped in `<Text path=…>` and every image uses `<Photo>` or `<Logo>`, so all of them stay editable in the browser (E key).
- Every animation must respect `useReduced()`. Use the `rise` / `staggerChild` helpers in `src/aicamp/motion.tsx`.
- Never invent statistics, names or claims. Use `[placeholder]` text instead.
- Brand tokens are in `src/aicamp/theme.css`.
- Verify changes with `npm run build`. The upstream AutoDeck files under `src/engine` and `src/slides` have pre-existing type errors, so `tsc` isn't part of the build.
