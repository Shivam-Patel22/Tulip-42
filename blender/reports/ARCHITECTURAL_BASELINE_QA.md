# Architectural Baseline QA — Tulip 42

**Inspected Blend File:** `D:\PROJECTS\Tulip42\blender\phase-1\Tulip42_201_701_East.blend`  
**Total Scene Objects:** `159` (`01_Architecture: 70`, `02_Doors_Windows: 13`, `03_Furniture: 20`, `04_Kitchen: 7`, `05_Bathrooms: 7`, `06_Lighting: 1`, `07_Collision: 33`, `08_Navigation: 6`, `09_Cameras: 2`)

---

## 1. Confirmed Dimensions (Sheet `08` — `201-701 EAST`)

- Drawing: `10'3" × 17'3"` (`3.1242 m × 5.2578 m`)
- Kitchen & Dining: `10'6" × 13'6"` (`3.2004 m × 4.1148 m`)
- Bedroom 1: `10'0" × 10'0"` (`3.0480 m × 3.0480 m`)
- Bedroom 2: `10'6" × 12'3"` (`3.2004 m × 3.7338 m`)
- Balcony: `10'6" × 4'3"` (`3.2004 m × 1.2954 m`)
- General Toilet: `4'6" × 7'0"` (`1.3716 m × 2.1336 m`)
- Toilet 2: `4'0" × 7'0"` (`1.2192 m × 2.1336 m`)
- Utility: `5'0" × 8'9"` (`1.5240 m × 2.6670 m`)
- Store: `3'9" × 6'6"` (`1.1430 m × 1.9812 m`)
- Hand Wash (`H.W.`): `4'6" × 2'0"` (`1.3716 m × 0.6096 m`)

---

## 2. Blender-Measured Dimensions & QA Checks

- **Drawing Room Internal Wall-to-Wall:** `3.1242 m × 5.2578 m` (`PASS`)
- **East/West Orientation:** Exterior facade + NE window + Sofa on East (`+X`); Bedroom 1 partition + TV unit + NW Kitchen/Dining passage on West (`-X`) (`PASS`)
- **North Entrance Collider Fix:** `col_L1_Drawing_Wall_N` split into `col_L1_Drawing_Wall_N_West` and `_East` (`entrance_collider_fixed: true`) (`PASS`)
- **Balcony Perimeter Collider Fix:** `col_L1_Balcony_Bounds` replaced by `col_L1_Balcony_Rail_S/E/W` (`balcony_collider_fixed: true`) (`PASS`)
- **Topology:** `0` non-manifold meshes, `0` inverted normals (`PASS`)

---

## 3. Provisional Dimensions (Tagged `provisional_dims`)

- Clear wall height (`2.90 m`), wall thickness (`0.15 m`), slab thickness (`0.15 m`), balcony step (`-0.02 m`), railing height (`1.05 m`), door/window heights & widths, duct depths, and furniture dimensions.

---

## 4. Architectural Conflicts & Missing Information

- **Conflicts:** `104 WEST` Alternative-1 vs Alternative-2 (Sheets `06`/`07`); `L1` Store (`3'9"×6'6"` on Sheet `08` vs `4'9"×6'3"` on Sheets `02`/`03`); `L3` Kitchen/Dining (`10'0"×7'0"`/`7'6"×8'3"` vs `10'0"×7'9"`/`7'6"×7'9"`); `L2` Drawing width (`14'3"` vs `16'3"`) and Utility presence; Ground open parking (`11` legend vs `13` drawn).
- **Missing:** `references/recording/reference-walkthrough.mp4`, architectural sections/elevations (vertical heights), lobby interior design, and flat commercial data (areas, prices, availability).
