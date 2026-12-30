# Interaction QA Report — Tulip 42

**Live Test URL:** `http://localhost:5173` (with Express API on `http://localhost:5000`)

## End-to-End Browser QA Results
1. **Intro → Building:** Verified `Tulip 42 – Darman` overlay and `Explore Building (Skip Intro)` transition (`PASS`).
2. **Building Selection & L2/L3 Guard:** Verified `Wing A` → `F2` → `A-201` (`East · L1`, `Unconfirmed`, `On request`) and `Wing B` → `B-201` (`L2` pending notice + disabled cutaway/walkthrough buttons) (`PASS`).
3. **From Above & Themes/Finishes:** Verified 9 room labels and `Bare` / `Unfurnished` / `Furnished` + `Warm Walnut` / `White Oak` / `Emerald` live material swaps (`PASS`).
4. **Lobby → Lift → Flat & Room Shortcuts:** Verified `Take Lift 1 → Floor 2`, `Open Door — Enter A-201`, `Kitchen`, `Bedroom 1`, `Balcony`, `Sit (C)` / `Stand (C)`, and `Day` / `Evening` / `Night` (`PASS`).

## Fixes Applied After Initial Browser QA
1. **Camera Reset on Mode Switch:** Added `camera.position.set(...)` reset in `BuildingScene.jsx` and `TopViewScene.jsx` so returning from `From Above` to `Building` frames the exterior building cleanly.
2. **Walkthrough `setState` During Render:** Separated lift arrival (`setWalkStage('door')`) into its own `useEffect` in `WalkthroughScene.jsx`.
3. **PointerLock `WrongDocumentError`:** Replaced auto-locking `PointerLockControls` with safe drag-look + optional pointer lock so embedded/mobile viewports never throw `WrongDocumentError`.
4. **Mobile (`390×844`) Layout:** Adjusted `.left-panel` (`top: 138px`), `.side-card`, `.bottom-bar`, and joystick (`82×82`) to prevent overlapping the wrapped top bar and `RoomBar`.
