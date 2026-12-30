# Phase 1A Apartment Model QA Report — Tulip 42 (`201–701 East`)

**Working Blend File:** `D:\PROJECTS\Tulip42\blender\phase-1\Tulip42_201_701_East.blend`  
**Architectural Source:** `All Floor Plans.pdf` — Sheet `08` (`201-701 EAST`, Scale `1:40`, dated `28/12/2026`)  
**Visual Reference:** `Fv_Cut Plan -2.png` (from `TULIP-42 FINAL RESO. IMAGES-1-001.zip`)

---

## 1. Blender Organisation & Object Inventory (`159` Objects Total)

| Collection | Object Count | Contents |
|---|---|---|
| `01_Architecture` | `70` | Floors, hidden cutaway ceilings (`hide_render=True`), walls, lintels, sills, ducts, balcony slab & railing |
| `02_Doors_Windows` | `13` | Balcony sliding door, East NE window, Bed 1 window, Main entrance door, interior door frames |
| `03_Furniture` | `20` | Drawing sofa/table/TV, Dining table + 4 chairs, Bed 1 & Bed 2 beds/headboards/side tables/wardrobes |
| `04_Kitchen` | `7` | Kitchen base counter, granite top, sink, hob, wall cabinets, fridge, Utility washer |
| `05_Bathrooms` | `7` | G.Toilet & Toilet 2 WCs/basins/showers, H.W. basin |
| `06_Lighting` | `1` | `Sun_Daylight` |
| `07_Collision` | `33` | Wireframe wall/floor/balcony-perimeter collision meshes (`hide_render=True`) |
| `08_Navigation` | `6` | `mk_L1_*` floor navigation markers (Drawing, KitchenDining, Bedroom1, Bedroom2, Balcony, EntranceFoyer) |
| `09_Cameras` | `2` | `Cam_Arch_Main`, `Cam_Target` |

---

## 2. Phase 0 Collision Fixes Verified

- **North Wall Collider Split:** `col_L1_Drawing_Wall_N` replaced by `col_L1_Drawing_Wall_N_West` and `col_L1_Drawing_Wall_N_East`, leaving the NE Main Entrance doorway (`x ∈ [0.4621, 1.4621]`) unobstructed.
- **Balcony Perimeter Colliders:** Solid `col_L1_Balcony_Bounds` replaced by `col_L1_Balcony_Rail_S`, `col_L1_Balcony_Rail_E`, and `col_L1_Balcony_Rail_W`, leaving the balcony floor walkable.

---

## 3. Architectural Dimension Verification (Sheet `08`)

| Space | Confirmed (Sheet `08`) | Metric Target (`m`) | Actual in Blender (`m`) | Status |
|---|---|---|---|---|
| Drawing Room | `10'3" × 17'3"` | `3.1242 × 5.2578` (clear) | `3.1242 × 5.2578` (inner walls) | **CONFIRMED & VERIFIED (`0.00%`)** |
| Balcony | `10'6" × 4'3"` | `3.2004 × 1.2954` | `3.2004 × 1.2954` | **CONFIRMED & VERIFIED (`0.00%`)** |
| Kitchen & Dining | `10'6" × 13'6"` | `4.1148 × 3.2004` | `4.1148 × 3.2004` | **CONFIRMED & VERIFIED (`0.00%`)** |
| Bedroom 1 | `10'0" × 10'0"` | `3.0480 × 3.0480` | `3.0480 × 3.0480` | **CONFIRMED & VERIFIED (`0.00%`)** |
| Bedroom 2 | `10'6" × 12'3"` | `3.7338 × 3.2004` | `3.7338 × 3.2004` | **CONFIRMED & VERIFIED (`0.00%`)** |
| General Toilet | `4'6" × 7'0"` | `1.3716 × 2.1336` | `1.3716 × 2.1336` | **CONFIRMED & VERIFIED (`0.00%`)** |
| Toilet 2 | `4'0" × 7'0"` | `1.2192 × 2.1336` | `1.2192 × 2.1336` | **CONFIRMED & VERIFIED (`0.00%`)** |
| Utility | `5'0" × 8'9"` | `1.5240 × 2.6670` | `1.5240 × 2.6670` | **CONFIRMED & VERIFIED (`0.00%`)** |
| Store | `3'9" × 6'6"` | `1.1430 × 1.9812` | `1.1430 × 1.9812` | **CONFIRMED & VERIFIED (`0.00%`)** |
| Hand Wash (`H.W.`) | `4'6" × 2'0"` | `1.3716 × 0.6096` | `1.3716 × 0.6096` | **CONFIRMED & VERIFIED (`0.00%`)** |

### Mesh Topology & Quality
- **Non-manifold meshes:** `0`
- **Inverted normals:** `0`

---

## 4. Provisional & Unresolved Measurements

All unprinted vertical/structural dimensions remain tagged `provisional_dims`:
- Clear wall height (`2.90 m`), wall thickness (`0.15 m`), slab thickness (`0.15 m`), balcony step (`-0.02 m`), railing height (`1.05 m`).
- Door widths/heights (Main entrance `1.00 × 2.10 m`, Bedrooms `0.90 × 2.10 m`, Bathrooms/Store `0.75 × 2.10 m`), window sizes/sills, duct depths (`0.80 m`, `0.90 m`, `1.30 m`), and preliminary furniture dimensions.
- Unresolved: `Store` dimension conflict between Sheet `08` (`3'9" × 6'6"`) and Sheets `02`/`03` (`4'9" × 6'3"`).

---

## 5. Rendered Screenshots (`blender/phase-1/screenshots/`)

1. [01_top_orthographic_plan.png](file:///D:/PROJECTS/Tulip42/blender/phase-1/screenshots/01_top_orthographic_plan.png)
2. [02_isometric_cutaway.png](file:///D:/PROJECTS/Tulip42/blender/phase-1/screenshots/02_isometric_cutaway.png)
3. [03_drawing_room_interior.png](file:///D:/PROJECTS/Tulip42/blender/phase-1/screenshots/03_drawing_room_interior.png)
4. [04_dining_kitchen.png](file:///D:/PROJECTS/Tulip42/blender/phase-1/screenshots/04_dining_kitchen.png)
5. [05_bedroom_1.png](file:///D:/PROJECTS/Tulip42/blender/phase-1/screenshots/05_bedroom_1.png)
6. [06_bedroom_2.png](file:///D:/PROJECTS/Tulip42/blender/phase-1/screenshots/06_bedroom_2.png)
7. [07_bathroom.png](file:///D:/PROJECTS/Tulip42/blender/phase-1/screenshots/07_bathroom.png)
8. [08_balcony.png](file:///D:/PROJECTS/Tulip42/blender/phase-1/screenshots/08_balcony.png)
9. [09_entrance_foyer.png](file:///D:/PROJECTS/Tulip42/blender/phase-1/screenshots/09_entrance_foyer.png)
