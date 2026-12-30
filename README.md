# mutiny-tide-playgama-publish

Mutiny Tide, packaged for publishing on Playgama.

## Layout

- `game/` — the Playgama build exactly as uploaded (`index.html`, `boot.js`, `game.js`, `playgama-bridge-config.json`, `snd/`, `fonts/`). Zip the contents of this folder to make a new archive.
- `covers/` — the three listing covers: `square.png` (800×800), `portrait.png` (1080×1920), `landscape.png` (1920×1080).
- `original/artifact-index.html` — the original single-file version of the game, before the Playgama port.
- `qa/` — local smoke test: `serve.js` serves a folder, `smoke.js` loads the game at four screen sizes with the Playgama Bridge in mock mode and saves screenshots. The PNGs are from the run against `mutiny-tide-1.0.0`.

## Playgama state

- Game id: `cmy39wgkg1md6id0h1pzhp7zg` (draft)
- Live archive: `mutiny-tide-1.0.4`, id `cmy4x117v3nnwlb0h5q3squ0d`, build check passed, Bridge 2.5.3 (earlier: 1.0.3 `cmy4quu5n37pnlb0hobkl37mx`, 1.0.2 `cmy3w13o40njqlb0hltwgnu5t`, 1.0.0 `cmy39zlwx0z2ohh0hrqbpgxzc`, 1.0.1 `cmy3lwpdh096xl90hy4ai8isg`)
- Covers and listing form are filled in.
- Published for qualification on 2026-12-25, updated to 1.0.4 on 2026-12-26: https://playgama.ai/play/7sxg5czqclndk4 (temporary link until the game reaches the catalog)

## Changes in 1.0.1

- Short landscape phones: the Sound button no longer sits on the joystick, and the tutorial tip no longer covers the Round shot and Patch hull buttons.
- Short portrait phones: the tutorial tip no longer covers the Sound button.
- Ads: the game re-reads the platform's pause state twice a second, and if the platform still holds the game a few seconds after an ad has ended it shows a "Tap to continue" button. `qa/stuck.js` simulates that case.

## Changes in 1.0.2

- The dock-departure ad is requested about 0.7 seconds after the Leave tap instead of inside it, the same way the ship-lost ad already worked. `qa/dock.js` checks this.

## Changes in 1.0.3

- The title screen no longer waits for the 1.3 MB of sounds. Only the fonts and `game.js` hold it up; sounds load behind it, smallest first, and are decoded as they arrive. On a simulated slow phone connection (1.6 Mbit/s) the title screen appears in about 2 s instead of 8.6 s. `qa/load.js` times this and `qa/sound.js` checks late sounds still play.
- The build reports its version to Playgama (`bridge.gameVersion`), so errors can be told apart by build.

## Changes in 1.0.4

- Title screen: a large "Play" button comes first (it was "Set sail", below the name box), the captain's name is marked optional and sits below, and Enter starts the game. `qa/enter.js` checks the Enter key; `qa/titleshot.js` takes the screenshots.
- The tests turn off animations (`reducedMotion`) because the Play button pulses.

## Changes in 1.1.0: four trading companies (step 1)

- Three new companies join West Worchester (red): Northmoor Whaling & Fur Company (blue, north), Eastreach Silk & Tea Concern (green, east) and South Carrow Sugar & Rum Syndicate (orange, south). All are defined in `FIRMS` near the top of `game/game.js`.
- Their merchants sail the home sea from the first minute (about half the traders there) and are the main traders in the seas in their own direction. Escorts, port patrols and hunters fly the local company's colour.
- Northmoor merchants have 30% more hull and are 12% slower; Eastreach merchants have 20% less hull and are 18% faster.
- Three new goods: whale oil, furs and tea. Each company's merchants carry their own cargo. Taking a Carrow merchant gives extra morale.
- Not built yet: the three companies' own islands and win conditions, and anything in "you run the company" mode.
- `qa/firms.js` tests this against a debug copy of the game that exposes its internals; the comment at the top of the script's run block in this README shows how to make one.

## Changes in 1.2.0: nemeses

Uploaded to Playgama as archive `cmy7rv90i04qmkm0hs93x6nlr` (build check passed; published for qualification 2026-12-28 21:18 UTC and now the live build). It includes the 1.1.0 companies; the separate 1.1.0 archive is `cmy7rcsp103khkm0hiltq2stg`.

Adapted from the Deviant system of the owner's other game. The code is the `NEMESES` block in `game/game.js`.

- An enemy captain who sinks you, or throws your boarding party back, is promoted and remembered, even in the next game (saved under the `nem` key). Company captains become Commodore, Admiral, then Grand Admiral; pirates become Dread Captain, Sea Lord, then Pirate King.
- A nemesis comes back to hunt you with one more ship under their flag per rank, a bigger ship of their own from the second rank, and 25% more strength per rank. A third-rank nemesis follows you into every sea; the others wait in the sea where they last beat you.
- Their name shows in yellow, orange or red. Sinking or boarding one removes them for good and pays a bounty.
- At most eight are remembered; the lowest-ranked is dropped. The title screen lists the three worst.
- Solo play only. Forts, town guards, raiders, ferries and the flagship boss never become nemeses.
- `qa/nemesis.js` tests the life cycle against a debug copy that also exposes `hitMe,hurt,nemCome,nemL,nemT,kn,clear,towns,mineT`.

## Changes in 1.2.1: iPads

Archive `cmy9gs9931w25kn0h659asfx2`, published for qualification 2026-12-30 01:39 UTC and now the live build.

- iPads identify themselves as Macs by default, so the Bridge reports `desktop` and the game gave them keyboard controls with no joystick. A "desktop" whose only pointer is a finger now gets touch controls. Real desktops are unchanged.
- `qa/ipados.js` checks this; `qa/tablet.js` checks layout at iPad Mini and iPad Pro 11 sizes in both orientations.

## Changes in 1.3.0: title screen

Archive `cmyaam1wc2c1qjw0hg350nx8b`, published for qualification 2026-12-30 15:47 UTC and now the live build.

- The title screen now plays a looping sea battle behind the menu: your ship takes a merchant from each of the four companies in turn (sails in, three broadsides, sinks, gold floats up). It is `demo()` in `game/game.js`, draws only, and has four layouts: wide, tall (phones and upright tablets), short sideways phones, and in-between sizes. With "reduce motion" on, the old still scene is shown.
- Anonymous title-screen events through `bridge.analytics.send`: `title_waiting` (at 5, 15 and 40 seconds if still there), `title_how_opened`, `title_play_tapped` and `title_left`, each with the seconds spent and whether How to play was opened.
- `qa/titlescene.js` screenshots the scene at six sizes and lists the events sent.

## Running the smoke test

```
cd qa
npm install
node serve.js ../game &
node smoke.js
node stuck.js
node dock.js
node load.js
node sound.js
node enter.js
```

`firms.js` needs a debug copy: copy `game/` somewhere, and in that copy's `game.js` add `window.__dbg={get ents(){return ents},get me(){return me},get fight(){return fight},startBoard,FIRMS,KINDS,closeDlg};` just before the final `})()`, then serve that copy and run `node firms.js`.

## Promo video

`promo/mutiny-tide-promo.mp4` is a 25-second vertical (1080x1920) clip for TikTok, Reels and Shorts, made from the game's own footage, fonts and battle music. `promo/record.js` records a staged take from a debug copy of the game; `promo/build.sh` cuts it and adds the captions.
