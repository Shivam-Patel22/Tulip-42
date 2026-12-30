# Phase 0.3 Architectural Correction & Audit Report — Tulip 42

**Working Blend File:** `D:\PROJECTS\Tulip42\blender\phase-0\Tulip42_Phase0_Test_v03.blend`  
**Backup Blend File:** `D:\PROJECTS\Tulip42\blender\phase-0\Tulip42_Phase0_Test_backup.blend`  
**Original Preserved:** `D:\PROJECTS\Tulip42\Tulip42_Phase0_Test.blend` (untouched)  
**Drawing Reference:** `All Floor Plans.pdf` — Sheet `08` (`201-701 EAST`, Scale `1:40`) & `Fv_Cut Plan -2.png`

---

## 1. Changes Made (v03)

1. **Backup & Versioning:** Saved backup to `Tulip42_Phase0_Test_backup.blend` and all corrections to `Tulip42_Phase0_Test_v03.blend`.
2. **East/West Orientation Corrected (Sheet `08`):**
   - **West (`-X`):** Replaced full solid wall with `fin_L1_Drawing_Wall_W_Bed1` (`3.0480 m` / `10'0"` Bedroom 1 partition along southern portion) leaving a `2.2098 m` open passage on the NW side to Kitchen & Dining.
   - **East (`+X`):** Replaced open side with exterior wall (`fin_L1_Drawing_Wall_E_South`, `fin_L1_Drawing_Wall_E_North`, `fin_L1_Drawing_Wall_E_Sill`, `fin_L1_Drawing_Wall_E_Lintel`) and added the NE exterior window (`win_L1_Drawing_EastWindow_Frame`, `win_L1_Drawing_EastWindow_Glass`).
3. **Furniture Repositioned & De-overlapped:**
   - Moved L-sofa (`furn_L1_Drawing_SofaBack`, `furn_L1_Drawing_SofaBase`, `furn_L1_Drawing_SofaChaise`) to the **East (`+X`)** exterior wall facing **West (`-X`)**, with zero X-range overlap (`Back: 1.3621..1.5621`, `Base: 0.6621..1.3621`, `Chaise: -0.1379..0.6621`).
   - Moved `furn_L1_Drawing_TVUnit` to the **West (`-X`)** Bedroom 1 partition wall.
   - Centered `furn_L1_Drawing_CoffeeTable` at `(0.10, -0.35, 0.19)`.
4. **Balcony Added (South End):**
   - Added separate `fin_L1_Balcony_Floor` (`3.2004 m × 1.2954 m` / `10'6" × 4'3"`), `fin_L1_Balcony_Threshold`, and railings (`fin_L1_Balcony_Railing_S`, `_E`, `_W`).
5. **Entrance & Foyer Added (NE Corner):**
   - Split North wall (`fin_L1_Drawing_Wall_N_West`, `_East`, `_Lintel`) for the NE main entrance (`door_L1_MainEntrance_Frame`, `door_L1_MainEntrance_Panel`) and added `fin_L1_Foyer_Floor` outside the entry.
6. **Collision Geometry (`col_`) Added:**
   - Added `col_L1_Drawing_Wall_W_Bed1`, `col_L1_Drawing_Wall_E`, `col_L1_Drawing_Wall_N`, `col_L1_Drawing_FloorBounds`, and `col_L1_Balcony_Bounds` (wireframe display, `hide_render = True`).

---

## 2. Dimensions Verified (Direct Blender API Measurements)

| Element | Expected (Sheet `08`) | Actual in `v03` | Status |
|---|---|---|---|
| Drawing Room Width (X, internal) | `10'3"` = `3.1242 m` | `3.1242 m` | **CONFIRMED & VERIFIED (`0.00%` error)** |
| Drawing Room Length (Y, internal) | `17'3"` = `5.2578 m` | `5.2578 m` | **CONFIRMED & VERIFIED (`0.00%` error)** |
| Bedroom 1 Partition Length (W wall) | `10'0"` = `3.0480 m` | `3.0480 m` | **CONFIRMED & VERIFIED (`0.00%` error)** |
| NW Kitchen/Dining Opening | Remaining North-West span | `2.2098 m` | **VERIFIED IN BLENDER** |
| Balcony Width (X) | `10'6"` = `3.2004 m` | `3.2004 m` | **CONFIRMED & VERIFIED (`0.00%` error)** |
| Balcony Depth (Y) | `4'3"` = `1.2954 m` | `1.2954 m` | **CONFIRMED & VERIFIED (`0.00%` error)** |

---

## 3. Remaining Provisional Dimensions (Tagged `provisional_dims`)

- Wall height (`2.90 m`), wall thickness (`0.15 m`), slab thickness (`0.15 m`), balcony step (`-0.02 m`), balcony railing height (`1.05 m`).
- South balcony sliding door opening (`2.40 m × 2.20 m`), threshold (`2.40 m × 0.15 m × 0.02 m`).
- East NE exterior window (`1.10 m × 1.50 m`, sill `0.70 m`).
- Main entrance door (`1.00 m × 2.10 m`) and NE foyer landing (`1.40 m × 1.40 m`).
- Furniture dimensions and material selections (awaiting final interior/theme specs).

---

## 4. Differences from Sheet `08` (Single-Room Scope)

- Adjacent rooms (`Kitchen & Dinning`, `Bedroom 1`, `Store`, `Ele. Duct`) are not modelled in Phase 0.3; only the Drawing room, Balcony, and NE Foyer boundary are present.
- Planter box along the balcony/NE corner (shown on `Fv_Cut Plan -2.png`) is deferred to Phase 2/4.

---

## 5. Object Inventory Summary (`36` Objects in `05_Phase0_Test`)

- **Finishes (`fin_` — 17):** `fin_L1_Drawing_Floor`, `fin_L1_Drawing_Wall_W_Bed1`, `fin_L1_Drawing_Wall_E_South`, `fin_L1_Drawing_Wall_E_North`, `fin_L1_Drawing_Wall_E_Sill`, `fin_L1_Drawing_Wall_E_Lintel`, `fin_L1_Drawing_Wall_N_West`, `fin_L1_Drawing_Wall_N_East`, `fin_L1_Drawing_Wall_N_Lintel`, `fin_L1_Drawing_Wall_S_L`, `fin_L1_Drawing_Wall_S_R`, `fin_L1_Drawing_Wall_S_Lintel`, `fin_L1_Foyer_Floor`, `fin_L1_Balcony_Floor`, `fin_L1_Balcony_Threshold`, `fin_L1_Balcony_Railing_S`, `fin_L1_Balcony_Railing_E`, `fin_L1_Balcony_Railing_W` (18 `fin_` objects).
- **Windows & Doors (`win_` / `door_` — 7):** `win_L1_Drawing_BalconyFrame_Top`, `win_L1_Drawing_BalconyFrame_Mid`, `win_L1_Drawing_BalconyGlass`, `win_L1_Drawing_EastWindow_Frame`, `win_L1_Drawing_EastWindow_Glass`, `door_L1_MainEntrance_Frame`, `door_L1_MainEntrance_Panel`.
- **Furniture (`furn_` — 5):** `furn_L1_Drawing_SofaBack`, `furn_L1_Drawing_SofaBase`, `furn_L1_Drawing_SofaChaise`, `furn_L1_Drawing_TVUnit`, `furn_L1_Drawing_CoffeeTable`.
- **Navigation & Collision (`mk_` / `col_` — 6):** `mk_L1_Drawing_Center`, `col_L1_Drawing_Wall_W_Bed1`, `col_L1_Drawing_Wall_E`, `col_L1_Drawing_Wall_N`, `col_L1_Drawing_FloorBounds`, `col_L1_Balcony_Bounds`.
- **Scene Setup (`99_Scene_Setup` — 3):** `Cam_Arch_Main`, `Cam_Target`, `Sun_Daylight`.

---

## 6. Screenshot Links

- [01_isometric_v03.png](file:///D:/PROJECTS/Tulip42/blender/phase-0/screenshots/01_isometric_v03.png)
- [02_top_ortho_v03.png](file:///D:/PROJECTS/Tulip42/blender/phase-0/screenshots/02_top_ortho_v03.png)
- [03_interior_v03.png](file:///D:/PROJECTS/Tulip42/blender/phase-0/screenshots/03_interior_v03.png)
- [04_east_elevation_v03.png](file:///D:/PROJECTS/Tulip42/blender/phase-0/screenshots/04_east_elevation_v03.png)
- [05_balcony_v03.png](file:///D:/PROJECTS/Tulip42/blender/phase-0/screenshots/05_balcony_v03.png)

---

## 7. Remaining Architectural Questions

See [OPEN_ARCHITECTURAL_QUESTIONS.md](file:///D:/PROJECTS/Tulip42/OPEN_ARCHITECTURAL_QUESTIONS.md) — specifically floor-to-floor heights, slab/wall thicknesses, door/window heights, balcony railing height, and `104 WEST` / `Store` / `Kitchen` discrepancies.
