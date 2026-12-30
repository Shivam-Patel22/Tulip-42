# Performance Report — Tulip 42

**Production Build (`cd client && npm run build`):**
- `dist/index.html`: `0.48 kB` (`0.33 kB` gzip)
- `dist/assets/index-*.css`: `1.73 kB` (`0.74 kB` gzip)
- `dist/assets/index-*.js`: `1,085.77 kB` (`303.91 kB` gzip)

**3D Asset Payload (`client/public/models/`):**
- `building.glb`: `~1.37 MB`
- `surroundings.glb`: `~291 KB`
- `lobby.glb`: `~126 KB`
- `terrace.glb`: `~11 KB`
- `flat-L1.glb` (loaded on demand in `From Above` / `Walk Inside`): `~480 KB`
- **Total Initial Building Load:** `~1.80 MB` GLB + `~305 KB` gzipped JS/CSS = **`~2.1 MB`** (well under `< 10 MB` PRD budget).

**Note:** FPS on physical mid-range mobile devices has not been benchmarked on hardware yet; Meshopt/KTX2 compression can be applied in Phase 4 if needed.
