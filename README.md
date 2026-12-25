# mutiny-tide-playgama-publish

Mutiny Tide, packaged for publishing on Playgama.

## Layout

- `game/` — the Playgama build exactly as uploaded (`index.html`, `boot.js`, `game.js`, `playgama-bridge-config.json`, `snd/`, `fonts/`). Zip the contents of this folder to make a new archive.
- `covers/` — the three listing covers: `square.png` (800×800), `portrait.png` (1080×1920), `landscape.png` (1920×1080).
- `original/artifact-index.html` — the original single-file version of the game, before the Playgama port.
- `qa/` — local smoke test: `serve.js` serves a folder, `smoke.js` loads the game at four screen sizes with the Playgama Bridge in mock mode and saves screenshots. The PNGs are from the run against `mutiny-tide-1.0.0`.

## Playgama state

- Game id: `cmy39wgkg1md6id0h1pzhp7zg` (draft)
- Archive: `mutiny-tide-1.0.0`, id `cmy39zlwx0z2ohh0hrqbpgxzc`, build check passed, Bridge 2.5.3
- Covers and listing form are filled in.
- Published for qualification on 2026-12-25: https://playgama.ai/play/7sxg5czqclndk4 (temporary link until the game reaches the catalog)

## Known issues in 1.0.0

On the smallest phone screen in landscape (568×320) the Sound button overlaps the joystick, and the tutorial tip covers part of the Round shot and Patch hull buttons until dismissed.

## Running the smoke test

```
cd qa
npm install
node serve.js ../game &
node smoke.js
```
