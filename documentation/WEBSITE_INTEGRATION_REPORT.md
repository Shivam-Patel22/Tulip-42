# Website Integration Report — Tulip 42

**Frontend:** `D:\PROJECTS\Tulip42\client\` (React 18, Vite 5, React Three Fiber, Drei, Three.js, Zustand)  
**Backend:** `D:\PROJECTS\Tulip42\server\` (Node.js, Express, Mongoose, JWT, rate-limiting)  
**3D Assets (`client/public/models/`):** `building.glb`, `surroundings.glb`, `lobby.glb`, `terrace.glb`, `flat-L1.glb` (`~2.28 MB` total)

## Implemented Modes & Integrations
1. **Intro (`IntroOverlay.jsx`):** Cloud/mist backdrop, `Tulip 42 – Darman` branding, loading progress bar, aerial building fly-in, `Explore Building (Skip Intro)` button.
2. **Building Mode (`BuildingScene.jsx` + `FlatCard.jsx`):** Orbit/zoom, 42 independently selectable & highlightable flats (`A-101..B-703`), `B / G / F1–F7 / T` level selector with smooth camera focus, `Both Wings / Wing A / Wing B` filter, status legend (`Available`, `Sold`, `Reserved`, `Unconfirmed`), null-safe area/price (`"On request"`), and validated enquiry form (`POST /api/enquiries`).
3. **From Above Mode (`TopViewScene.jsx` + `FinishPanel.jsx`):** Cutaway of `flat-L1.glb` (ceilings & colliders hidden), 9 room labels with Sheet `08` dimensions, live `Bare`/`Unfurnished`/`Furnished` and `Warm Walnut`/`White Oak`/`Emerald` material switching without scene reload.
4. **Walk Inside Mode (`WalkthroughScene.jsx` + `RoomBar.jsx` + `MobileControls.jsx`):** Lobby entrance → `Take Lift 1` / `Take Lift 2` → animated doors & floor counter → `Open Door — Enter A-201` (or `Skip`) → `WASD` + drag/pointer-lock look + `Esc` release + `C` to sit + `mk_*` floor markers + `col_*` wall collision + 8 room shortcuts + mobile virtual joystick.
5. **Layout Availability Guard:** `L2` (`B-x01`) and `L3` (`A-x02`, `A-x03`, `B-x02`, `B-x03`) display a pending-layout notice and disable cutaway/walkthrough until their detailed GLBs are exported.
