# Phase 0 Automated Blender Model Audit — Tulip 42

**Blend File:** `D:\PROJECTS\Tulip42\Tulip42_Phase0_Test.blend` (Read-Only Inspection)  
**Blender Version:** 5.3.1 (via Blender Lab MCP)  
**Unit System:** `METRIC` (`length_unit = METERS`, `scale_length = 1.0`)  
**Drawing Reference:** `All Floor Plans.pdf` — Sheet `08` (`DRG.NO.: 08`, `201-701 EAST`, Scale `1:40`, dated `28/12/2026`)  
**Visual Reference:** `Fv_Cut Plan -2.png` (from `TULIP-42 FINAL RESO. IMAGES-1-001.zip`)

---

## 1. Complete Scene & Object Inventory (`19` Objects Total)

### Collection Hierarchy
- `Scene Collection`
  - `00_Reference` (empty)
  - `01_Site_Surroundings` (empty)
  - `02_Building` → `Building_Structure`, `Wing_A`, `Wing_B` (all empty)
  - `03_Lobby_Terrace` → `Lobby`, `Terrace` (all empty)
  - `04_Flats` → `Flat_L1`, `Flat_L2`, `Flat_L3` (all empty)
  - `05_Phase0_Test` (16 mesh objects)
  - `99_Scene_Setup` (3 setup objects: `Cam_Arch_Main`, `Cam_Target`, `Sun_Daylight`)

### Object Table (Exact Blender API Measurements)

| Object Name | Type | Collection | Location (m) | Rotation (°) | Dimensions (m) | World BBox Min (m) | World BBox Max (m) | Material |
|---|---|---|---|---|---|---|---|---|
| `fin_L1_Drawing_Floor` | `MESH` | `05_Phase0_Test` | `(0.0, 0.0, -0.075)` | `(0, 0, 0)` | `(3.4242, 5.5578, 0.15)` | `(-1.7121, -2.7789, -0.15)` | `(1.7121, 2.7789, 0.0)` | `Mat_Floor_IvoryTile` |
| `fin_L1_Drawing_Wall_N` | `MESH` | `05_Phase0_Test` | `(0.0, 2.7039, 1.45)` | `(0, 0, 0)` | `(3.4242, 0.15, 2.9)` | `(-1.7121, 2.6289, 0.0)` | `(1.7121, 2.7789, 2.9)` | `Mat_Wall_OffWhite` |
| `fin_L1_Drawing_Wall_W` | `MESH` | `05_Phase0_Test` | `(-1.6371, 0.0, 1.45)` | `(0, 0, 0)` | `(0.15, 5.2578, 2.9)` | `(-1.7121, -2.6289, 0.0)` | `(-1.5621, 2.6289, 2.9)` | `Mat_Wall_OffWhite` |
| `fin_L1_Drawing_Wall_E_South` | `MESH` | `05_Phase0_Test` | `(1.6371, -1.4459, 1.45)` | `(0, 0, 0)` | `(0.15, 2.366, 2.9)` | `(1.5621, -2.6289, 0.0)` | `(1.7121, -0.2629, 2.9)` | `Mat_Wall_OffWhite` |
| `fin_L1_Drawing_Wall_S_L` | `MESH` | `05_Phase0_Test` | `(-1.4561, -2.7039, 1.45)` | `(0, 0, 0)` | `(0.5121, 0.15, 2.9)` | `(-1.7121, -2.7789, 0.0)` | `(-1.2, -2.6289, 2.9)` | `Mat_Wall_OffWhite` |
| `fin_L1_Drawing_Wall_S_R` | `MESH` | `05_Phase0_Test` | `(1.4561, -2.7039, 1.45)` | `(0, 0, 0)` | `(0.5121, 0.15, 2.9)` | `(1.2, -2.7789, 0.0)` | `(1.7121, -2.6289, 2.9)` | `Mat_Wall_OffWhite` |
| `fin_L1_Drawing_Wall_S_Lintel` | `MESH` | `05_Phase0_Test` | `(0.0, -2.7039, 2.55)` | `(0, 0, 0)` | `(2.4, 0.15, 0.7)` | `(-1.2, -2.7789, 2.2)` | `(1.2, -2.6289, 2.9)` | `Mat_Wall_OffWhite` |
| `win_L1_Drawing_BalconyFrame_Top` | `MESH` | `05_Phase0_Test` | `(0.0, -2.7039, 2.175)` | `(0, 0, 0)` | `(2.4, 0.08, 0.05)` | `(-1.2, -2.7439, 2.15)` | `(1.2, -2.6639, 2.2)` | `Mat_Frame_Charcoal` |
| `win_L1_Drawing_BalconyFrame_Mid` | `MESH` | `05_Phase0_Test` | `(0.0, -2.7039, 1.1)` | `(0, 0, 0)` | `(0.05, 0.08, 2.2)` | `(-0.025, -2.7439, 0.0)` | `(0.025, -2.6639, 2.2)` | `Mat_Frame_Charcoal` |
| `win_L1_Drawing_BalconyGlass` | `MESH` | `05_Phase0_Test` | `(0.0, -2.7039, 1.1)` | `(0, 0, 0)` | `(2.34, 0.02, 2.14)` | `(-1.17, -2.7139, 0.03)` | `(1.17, -2.6939, 2.17)` | `Mat_Glass_Clear` |
| `furn_L1_Drawing_SofaBase` | `MESH` | `05_Phase0_Test` | `(-1.0621, -0.3, 0.21)` | `(0, 0, 0)` | `(0.9, 2.4, 0.42)` | `(-1.5121, -1.5, 0.0)` | `(-0.6121, 0.9, 0.42)` | `Mat_Fabric_Blue` |
| `furn_L1_Drawing_SofaBack` | `MESH` | `05_Phase0_Test` | `(-1.4121, -0.3, 0.39)` | `(0, 0, 0)` | `(0.2, 2.4, 0.78)` | `(-1.5121, -1.5, 0.0)` | `(-1.3121, 0.9, 0.78)` | `Mat_Fabric_Blue` |
| `furn_L1_Drawing_SofaChaise` | `MESH` | `05_Phase0_Test` | `(-0.7121, -1.08, 0.21)` | `(0, 0, 0)` | `(1.6, 0.85, 0.42)` | `(-1.5121, -1.505, 0.0)` | `(0.0879, -0.655, 0.42)` | `Mat_Fabric_Blue` |
| `furn_L1_Drawing_CoffeeTable` | `MESH` | `05_Phase0_Test` | `(-0.1, -0.2, 0.19)` | `(0, 0, 0)` | `(0.65, 1.1, 0.38)` | `(-0.425, -0.75, 0.0)` | `(0.225, 0.35, 0.38)` | `Mat_Wood_Walnut` |
| `furn_L1_Drawing_TVUnit` | `MESH` | `05_Phase0_Test` | `(1.3121, -0.3, 0.225)` | `(0, 0, 0)` | `(0.4, 1.8, 0.45)` | `(1.1121, -1.2, 0.0)` | `(1.5121, 0.6, 0.45)` | `Mat_Wood_Walnut` |
| `mk_L1_Drawing_Center` | `MESH` | `05_Phase0_Test` | `(0.0, 0.8, 0.01)` | `(0, 0, 0)` | `(0.44, 0.44, 0.02)` | `(-0.22, 0.58, 0.0)` | `(0.22, 1.02, 0.02)` | `Mat_Marker_Nav` |
| `Cam_Arch_Main` | `CAMERA` | `99_Scene_Setup` | `(4.8, -5.8, 7.2)` | `(63.56, 0, 46.69)` | `(0, 0, 0)` | — | — | `lens = 35.0 mm` |
| `Cam_Target` | `EMPTY` | `99_Scene_Setup` | `(0.0, 0.0, 0.8)` | `(0, 0, 0)` | `(0, 0, 0)` | — | — | — |
| `Sun_Daylight` | `LIGHT` | `99_Scene_Setup` | `(10.0, -10.0, 15.0)` | `(55.0, 15.0, -35.0)` | `(0, 0, 0)` | — | — | `SUN`, `3.5`, `(1.0, 0.96, 0.9)` |

All mesh objects have scale `(1.0, 1.0, 1.0)` (transforms applied). All walls, windows, and furniture carry `provisional_dims: "height/thickness pending architectural sections"`.

---

## 2. Architectural Dimension Comparison (Internal Wall Faces)

| Parameter | Expected (Sheet `08`) | Actual in Blender | Difference (m) | Difference (%) | Classification |
|---|---|---|---|---|---|
| Room Width (X, internal) | `10'3"` = `3.1242 m` | `3.1242 m` (`1.5621 - (-1.5621)`) | `0.0000 m` | `0.00%` | **CONFIRMED & VERIFIED** |
| Room Length (Y, internal) | `17'3"` = `5.2578 m` | `5.2578 m` (`2.6289 - (-2.6289)`) | `0.0000 m` | `0.00%` | **CONFIRMED & VERIFIED** |
| Floor Elevation (top Z) | `0.0000 m` (datum) | `0.0000 m` | `0.0000 m` | — | **VERIFIED IN BLENDER** |
| Floor Slab Outer Size | Not specified | `3.4242 m × 5.5578 m × 0.15 m` | — | — | **UNCONFIRMED** (provisional `0.15 m` margin/thickness) |
| Wall Thickness | Not annotated on Sheet `08` | `0.1500 m` | — | — | **UNCONFIRMED** (provisional) |
| Wall Height | Not in PDF (no sections) | `2.9000 m` | — | — | **UNCONFIRMED** (provisional) |
| Balcony Opening (South) | Not annotated on Sheet `08` | `2.4000 m × 2.2000 m` | — | — | **UNCONFIRMED** (provisional) |
| Kitchen/Dining Opening | On **West** (`-X`) side (NW) | `2.8918 m` gap on **East** (`+X`) side (NE) | — | — | **MISMATCH** (mirrored side) |

---

## 3. Classification of All Findings

### A. CONFIRMED (Directly Supported by Sheet `08`)
- `DRAWING` room clear width: `10'3"` (`3.1242 m`).
- `DRAWING` room clear length: `17'3"` (`5.2578 m`).
- Balcony (`10'6" × 4'3"`) is located at the **South** end of the Drawing room.

### B. VERIFIED IN BLENDER (Measured Directly from Geometry)
- Internal wall-to-wall X distance is exactly `3.1242 m` (`0.00%` error).
- Internal wall-to-wall Y distance is exactly `5.2578 m` (`0.00%` error).
- All 16 room objects are cleanly separated by prefix (`fin_`, `win_`, `furn_`, `mk_`), have applied transforms (`scale = 1.0`), and rest cleanly on `z = 0.0000 m` (no floating furniture).

### C. MISMATCH (Measurable / Structural Difference vs Sheet `08` & `Fv_Cut Plan -2.png`)
1. **Left/Right (East/West) Orientation Mirrored:**
   - **Sheet `08` & `Fv_Cut Plan -2.png`:** The **East (`+X`) wall** is the exterior facade; the **West (`-X`) wall** borders Bedroom 1 (south half) and opens to Kitchen & Dining (north-west).
   - **Current Blender Model:** The opening is on the **East (`+X`) wall** (`fin_L1_Drawing_Wall_E_South` leaves a `2.8918 m` NE gap) while the **West (`-X`) wall** (`fin_L1_Drawing_Wall_W`) is solid.
2. **Sofa & TV Unit Placement Mirrored:**
   - **Sheet `08` & `Fv_Cut Plan -2.png`:** L-sofa sits against the **East** exterior wall (facing West), and the TV unit sits against the **West** Bedroom 1 partition wall.
   - **Current Blender Model:** `furn_L1_Drawing_SofaBase` is against the **West** wall (`x = -1.5121`) and `furn_L1_Drawing_TVUnit` is against the **East** wall (`x = +1.5121`).
   - Note: `furn_L1_Drawing_SofaBack` (`-1.5121` to `-1.3121`) overlaps `furn_L1_Drawing_SofaBase` (`-1.5121` to `-0.6121`) and `furn_L1_Drawing_SofaChaise` (`-1.5121` to `0.0879`), which is acceptable for blockout placeholders but should be separated/cleanly joined in Phase 2/4.

### D. UNCONFIRMED (Missing from Architectural Drawings)
- Floor-to-floor height, clear ceiling height, slab thickness, and wall thickness (exterior vs interior).
- Exact door/window widths, sill heights, and lintel heights.
- Exact sofa/TV/table dimensions (placeholders only).

### E. MISSING (Expected Elements Absent in Phase 0 Single-Room Test)
- **East exterior window** near the NE corner of the Drawing room (shown on Sheet `08` and `Fv_Cut Plan -2.png`).
- **Main flat entrance door & foyer boundary** at the NE corner (`201-701 EAST` entry).
- **Adjacent `BALCONY` (`10'6" × 4'3"`)** slab, railing, and planter box.
- **Collision mesh (`col_*`)** for first-person walkthrough wall collision (not yet created in `05_Phase0_Test`).

---

## 4. Visual Verification Screenshots

1. **Isometric View:** [01_isometric.png](file:///D:/PROJECTS/Tulip42/blender/phase-0/screenshots/01_isometric.png)
2. **Top Orthographic View:** [02_top_ortho.png](file:///D:/PROJECTS/Tulip42/blender/phase-0/screenshots/02_top_ortho.png)
3. **Front Orthographic View (South Balcony Elevation):** [03_front_ortho.png](file:///D:/PROJECTS/Tulip42/blender/phase-0/screenshots/03_front_ortho.png)
4. **Side Orthographic View (East Side):** [04_side_ortho.png](file:///D:/PROJECTS/Tulip42/blender/phase-0/screenshots/04_side_ortho.png)
5. **Interior Perspective View:** [05_interior_persp.png](file:///D:/PROJECTS/Tulip42/blender/phase-0/screenshots/05_interior_persp.png)

---

## 5. Recommended Corrections & Overall Assessment

- **Overall Assessment:**
  - **Plan-dimension accuracy (width & length):** **100.00%** (`3.1242 m × 5.2578 m`, `0.0000 m` error).
  - **Overall architectural fidelity:** Cannot be assigned a single percentage because vertical dimensions (heights, thicknesses, openings) are **unconfirmed** in the source PDF, and the East/West wall opening and furniture orientation are **mirrored** relative to Sheet `08`.
- **Recommended Corrections (once approved):**
  1. Mirror the East/West wall arrangement in `05_Phase0_Test` so the Bedroom 1 partition + Kitchen/Dining opening are on the **West (`-X`)** side and the exterior wall + NE window are on the **East (`+X`)** side, matching Sheet `08` and `Fv_Cut Plan -2.png`.
  2. Swap `Sofa` to the East wall and `TVUnit` to the West wall.
  3. Confirm vertical heights/wall thicknesses before Phase 1/2 full modelling.
