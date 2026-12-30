# Full Building Final QA — Tulip 42 (`v02`)

**Blend File:** `D:\PROJECTS\Tulip42\blender\phase-2\Tulip42_Complete_Building_Professional_v02.blend` (`1,313` objects)  
**Production GLBs (`client/public/models/`):**
- `building.glb` (`~1.37 MB`)
- `surroundings.glb` (`~291 KB`)
- `lobby.glb` (`~126 KB`)
- `terrace.glb` (`~11 KB`)
- `flat-L1.glb` (`~480 KB`)
- **Total Staged 3D Payload:** **`~2.28 MB`** (well under `< 10 MB` first-load budget)

## Verification Summary
- **42 Selectable Flats (`A-101..B-703`):** Preserved in `05_Wing_A`, `06_Wing_B`, and `10_Apartments`; Wing A front volumes recessed behind sliding glass doors so all 3 front balcony columns remain unobstructed.
- **Cycles Renders (`blender/phase-2/renders_v02/`):** `01_front_day.png`, `02_front_night.png`, `03_corner_view.png`, `05_lobby_interior.png` rendered and visually verified.
- **Frontend Build (`client/`):** Rebuilt with updated `v02` GLBs (`npm run build`).
- **Remaining Provisional / Open Items:** Vertical heights/slab thicknesses remain provisional pending VARAD sections; `flat-L2.glb` & `flat-L3.glb` detailed interiors await `104 WEST` & `L2` confirmation.
