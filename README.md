# Living World

A fantasy medieval god simulator featuring an autonomous living world, civilizations, kingdoms, warfare and divine powers.

## Current development status

**Milestone 1 — Engine Foundation, initial scaffold (v0.1.0).**

This package provides:
- Responsive application shell.
- Canvas 2D rendering foundation.
- Camera pan and zoom controls (mouse, touch and pinch).
- Basic simulation clock and speed controls.
- Vite development and production build configuration.
- Initial automated tests.
- GitHub Pages deployment workflow.
- Basic PWA manifest and service-worker shell.

The world grid is a temporary rendering placeholder. Procedural terrain, world data, civilizations, characters and divine powers are not implemented yet.

## Requirements

- Node.js 20.19+ or 22.12+
- npm 10+

## Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Test and build

```bash
npm test
npm run build
npm run preview
```

## GitHub Pages

The repository is configured for the project URL:

`https://aligh8991.github.io/living-world/`

The GitHub Actions workflow builds the application and deploys `dist/` to GitHub Pages.

In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.

## Project organization

- `src/engine/` — game lifecycle and simulation clock.
- `src/rendering/` — Canvas renderer and camera.
- `src/platform/` — browser platform integrations.
- `src/config/` — central configuration.
- `src/utils/` — reusable utilities.
- `src/styles/` — application styles.
- `tests/` — automated tests.
- `public/assets/` — static icons and future public assets.
- `docs/` — architecture and development notes.

## Development principles

- Keep simulation, rendering, UI, input and storage independent.
- Prefer small modules with one clear responsibility.
- Avoid adding dependencies without a concrete need.
- Add tests for important game rules and utilities.
- Profile on Android throughout development.
- Do not commit generated `node_modules/` or `dist/` directories.
