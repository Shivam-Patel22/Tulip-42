# Phase 0.3 Final Quality Assurance Report — Tulip 42

**Inspected File:** `D:\PROJECTS\Tulip42\blender\phase-0\Tulip42_Phase0_Test_v03.blend` (Read-Only QA)  
**Architectural Reference:** `All Floor Plans.pdf` — Sheet `08` (`201-701 EAST`, Scale `1:40`, dated `28/12/2026`)  
**Previous Audit Corrected:** `PHASE0_MODEL_AUDIT_v03.md` (`fin_` count corrected from `17` to `18`)

---

## 1. Orientation & Axis Relationship (Sheet `08` vs Blender)

On Sheet `08`, the title-block compass shows true North tilted ~18°–20° clockwise from sheet-up. In local flat modelling coordinates (`Tulip42_Phase0_Test_v03.blend`), the apartment is aligned orthogonally to Blender's world axes:
- **Local Architectural North (`+Y`):** Borders `Kitchen & Dinning` (NW), `Store`, and `201-701 EAST` entrance foyer (NE).
- **Local Architectural South (`-Y`):** `Balcony` (`10'6" × 4'3"`) and sliding balcony door.
- **Local Architectural East (`+X`):** Exterior facade wall with NE window and L-shaped sofa.
- **Local Architectural West (`-X`):** `Bedroom 1` partition wall (`10'0"` / `3.0480 m` from South) + TV unit on the southern portion, and `2.2098 m` open passage to `Kitchen & Dinning` on the northern portion.

**Result:** **PASS** — Matches Sheet `08` plan orientation cleanly. (In Phase 1 site assembly, the building/flat will be rotated to match true site compass North.)

---

## 2. Verified Object Inventory (Extracted Directly from Blender)

- **Complete Scene:** **`39`** objects total
- **`05_Phase0_Test`:** **`36`** mesh objects
  - `fin_` (Finishes): **`18`**
  - `win_` (Windows/Glazing): **`5`**
  - `furn_` (Furniture): **`5`**
  - `col_` (Collision): **`5`**
  - `door_` (Doors): **`2`**
  - `mk_` (Markers): **`1`**
- **`99_Scene_Setup`:** **`3`** objects (`Cam_Arch_Main`, `Cam_Target`, `Sun_Daylight`)
- **All Other Collections (`00_Reference`..`04_Flats`):** `0` objects

---

## 3. Geometry & Dimension Verification

| Check | Confirmed (Sheet `08`) | Measured in Blender (`v03`) | Status |
|---|---|---|---|
| Drawing Room Width (X, internal) | `10'3"` = `3.1242 m` | `3.1242 m` | **CONFIRMED & VERIFIED (`0.00%`)** |
| Drawing Room Length (Y, internal) | `17'3"` = `5.2578 m` | `5.2578 m` | **CONFIRMED & VERIFIED (`0.00%`)** |
| Bedroom 1 Partition (West wall) | `10'0"` = `3.0480 m` | `3.0480 m` | **CONFIRMED & VERIFIED (`0.00%`)** |
| NW Kitchen/Dining Opening | Remaining NW span | `2.2098 m` | **VERIFIED** |
| Balcony Width × Depth | `10'6" × 4'3"` = `3.2004 m × 1.2954 m` | `3.2004 m × 1.2954 m` | **CONFIRMED & VERIFIED (`0.00%`)** |
| Furniture Placement | East sofa facing West; West TV unit | Sofa `x = 0.6621..1.5621`; TV `x = -1.5621..-1.1621` | **VERIFIED (No overlap)** |

### Remaining Provisional Measurements
- Wall height (`2.90 m`), wall thickness (`0.15 m`), slab thickness (`0.15 m`), balcony step (`-0.02 m`), balcony railing height (`1.05 m`).
- Balcony sliding door (`2.40 m × 2.20 m`), threshold (`2.40 m × 0.15 m × 0.02 m`), East NE window (`1.10 m × 1.50 m`, sill `0.70 m`), Main entrance door (`1.00 m × 2.10 m`), Foyer landing (`1.40 m × 1.40 m`), and furniture blockout dimensions.

---

## 4. Model Quality Checks (`bmesh` & AABB Inspection)

- **Non-manifold edges / missing faces:** **0** meshes (`PASS`).
- **Inverted normals (signed volume ≤ 0):** **0** meshes (`PASS`).
- **Floating furniture (`min_z ≠ 0`):** **0** meshes (`PASS`).
- **Visible geometry overlaps:** **0** unintended overlaps among walls, floors, and furniture (`PASS`). Only expected `0.01–0.05 m` seating overlaps exist inside window/door frame-to-glass/threshold assemblies.
- **Collision Meshes (`col_*`) — 2 Discrepancies Found:**
  1. `col_L1_Drawing_Wall_N` spans `x ∈ [-1.7121, 1.7121]` continuously across the North wall, **obstructing the NE Main Entrance Door** (`x ∈ [0.4921, 1.4321]`) for walkthrough navigation.
  2. `col_L1_Balcony_Bounds` is a solid `3.2004 m × 1.2954 m × 1.05 m` volume over the balcony floor (`z ∈ [0.0, 1.05]`), which **blocks walking onto the balcony** if used as a solid collider; it should be split into 3 perimeter railing colliders (`_S`, `_E`, `_W`) in Phase 2.

---

## 5. Visual Evidence

- **Review Montage:** [PHASE0_FINAL_MONTAGE.png](file:///D:/PROJECTS/Tulip42/blender/phase-0/screenshots/PHASE0_FINAL_MONTAGE.png)
- **Individual Views:**
  1. [01_final_isometric.png](file:///D:/PROJECTS/Tulip42/blender/phase-0/screenshots/01_final_isometric.png)
  2. [02_final_top_orthographic.png](file:///D:/PROJECTS/Tulip42/blender/phase-0/screenshots/02_final_top_orthographic.png)
  3. [03_final_interior.png](file:///D:/PROJECTS/Tulip42/blender/phase-0/screenshots/03_final_interior.png)
  4. [04_final_east_elevation.png](file:///D:/PROJECTS/Tulip42/blender/phase-0/screenshots/04_final_east_elevation.png)
  5. [05_final_balcony.png](file:///D:/PROJECTS/Tulip42/blender/phase-0/screenshots/05_final_balcony.png)

---

## 6. Overall Recommendation

**Conditionally Approved for Phase 0 Sign-Off.**  
All confirmed plan dimensions (`10'3" × 17'3"` Drawing room, `10'6" × 4'3"` Balcony, `10'0"` Bedroom 1 partition), East/West orientation, furniture placement, mesh topology, and object counts (`36` in `05_Phase0_Test`, `3` in `99_Scene_Setup`, `39` total) pass QA.  
Before walkthrough testing in Phase 2, split `col_L1_Drawing_Wall_N` around the NE entrance doorway and replace `col_L1_Balcony_Bounds` with 3 perimeter railing colliders so both walkable openings remain unobstructed.
