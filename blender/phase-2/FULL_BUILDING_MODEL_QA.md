# Full Building Model QA — Tulip 42 (`Phase 2`)

**Blend File:** `D:\PROJECTS\Tulip42\blender\phase-2\Tulip42_Complete_Building_v01.blend`  
**GLB Exports (`D:\PROJECTS\Tulip42\models\`):** `building.glb` (`~295 KB`), `surroundings.glb` (`~25.8 KB`), `lobby.glb` (`~25.0 KB`), `terrace.glb` (`~11.1 KB`)

---

## 1. Building Structure & Collection Inventory (`330` Objects Total)

One connected 8-level building (`Basement`, `Ground`, `Floor 1` with private terraces, `Floors 2–7`, `Terrace`) across `17` collections (`00_References` .. `16_Cameras`).

- **42 Independently Selectable Apartments (`10_Apartments`):**
  - **Wing A (`05_Wing_A`, `21` flats):** `A-101..A-701` (`L1`, East), `A-102..A-702` (`L3`, West), `A-103..A-703` (`L3`, North)
  - **Wing B (`06_Wing_B`, `21` flats):** `B-101..B-701` (`L2`, East), `B-102..B-702` (`L3`, East), `B-103..B-703` (`L3`, East mirrored)
  - All 42 flats use shared instanced layout meshes (`Mesh_Flat_L1`, `Mesh_Flat_L2`, `Mesh_Flat_L3`) while preserving individual object names and custom properties (`flat_number`, `wing`, `floor`, `facing`, `layout`).

---

## 2. Lobby, Lifts & Staircase Verification

- **Two 10-Person Lifts (`07_Lift_Systems`):** `Lift_1_*` & `Lift_2_*` (`1.70 m × 1.95 m` cabin, `1700 × 1950 mm` confirmed) with shafts from Basement (`-3.30 m`) to Terrace (`+24.95 m`) and separate `Door_L` / `Door_R` objects ready for R3F animation.
- **Continuous Staircase (`08_Staircase`):** Flights and mid-landings connecting Basement through Terrace.
- **Lobbies & Foyers (`09_Lobby`):**
  - Basement A&B Foyer (`7'3" × 11'0"`), Basement Entrance (`12'6" × 13'3"`)
  - Ground A&B Foyer (`15'0" × 11'0"`), Ground Entrance (`12'6" × 13'3"`), provisional reception desk
  - Floors 1–7 `Floor_*_Corridor_AB` (`8'0" × 28'0"`)

---

## 3. Site, Basement, Ground & Terrace Verification

- **Site (`01_Site_Boundary`, `02_Surroundings`, `13_Landscape`):** Exact plot polygon (`29.27 m` N, `48.72 m` E, `33.22 m` W, `33.12 m` S angled road boundary), `24 m` wide road, Gate 1 & Gate 2, perimeter trees & shrubs.
- **Basement (`03_Basement`, Sheet `05`):** `35` parking spaces (`Park_B_01`..`Park_B_35`), `5.4 m` / `4.57 m` / `5.8 m` driveways, `Base_UGWT`, `Base_Ramp_WayToGround`.
- **Ground Floor (`04_Ground_Floor`, Sheet `01`):** `Shop_01` (`15'6"×23'9"`), `Shop_02` (`10'0"×32'3"`), `Shop_03` (`10'3"×37'9"`), `Shop_04..06` (`10'0"×40'9"`), `Gnd_IndoorGames` (`20'6"×25'3"`), `Gnd_Garden` (`14'6"×38'6"`), `Gnd_MeterRoom` (`25'9"×9'9"`), `11` open car parks (`Park_G_01`..`Park_G_11`).
- **Terrace (`11_Terrace`, Sheet `04`):** `Terr_MultiPurposeHall` (`23'5"×31'0"`), `Terr_Foyer` (`14'6"×10'3"`), `Terr_SolarArray`, `Terr_GardenLawn`, `Terr_YogaDeck`, `Terr_SittingLounge`, `Terr_JoggingTrack`, hollow perimeter parapet & terracotta coping.

---

## 4. Provisional & Missing Architectural Information

- Vertical heights (`H_BASE = 3.30 m`, `H_GND = 3.60 m`, `H_TYP = 3.05 m`, `Terr_Hall = 3.60 m`, `Parapet = 1.10 m`), slab/wall thicknesses, exact shop/lobby/staircase structural details, and `104 WEST` (Sheets `06`/`07`) resolution remain provisional until architect sections/confirmations are supplied.

---

## 5. Screenshots (`blender/phase-2/screenshots/`)

1. [01_full_building_front.png](file:///D:/PROJECTS/Tulip42/blender/phase-2/screenshots/01_full_building_front.png)
2. [02_full_building_back.png](file:///D:/PROJECTS/Tulip42/blender/phase-2/screenshots/02_full_building_back.png)
3. [03_full_building_isometric.png](file:///D:/PROJECTS/Tulip42/blender/phase-2/screenshots/03_full_building_isometric.png)
4. [04_full_building_bird_eye.png](file:///D:/PROJECTS/Tulip42/blender/phase-2/screenshots/04_full_building_bird_eye.png)
5. [05_building_cutaway.png](file:///D:/PROJECTS/Tulip42/blender/phase-2/screenshots/05_building_cutaway.png)
6. [06_wing_A.png](file:///D:/PROJECTS/Tulip42/blender/phase-2/screenshots/06_wing_A.png)
7. [07_wing_B.png](file:///D:/PROJECTS/Tulip42/blender/phase-2/screenshots/07_wing_B.png)
8. [08_basement_parking.png](file:///D:/PROJECTS/Tulip42/blender/phase-2/screenshots/08_basement_parking.png)
9. [09_ground_floor.png](file:///D:/PROJECTS/Tulip42/blender/phase-2/screenshots/09_ground_floor.png)
10. [10_lobby_interior.png](file:///D:/PROJECTS/Tulip42/blender/phase-2/screenshots/10_lobby_interior.png)
11. [11_lift_system.png](file:///D:/PROJECTS/Tulip42/blender/phase-2/screenshots/11_lift_system.png)
12. [12_staircase.png](file:///D:/PROJECTS/Tulip42/blender/phase-2/screenshots/12_staircase.png)
13. [13_terrace.png](file:///D:/PROJECTS/Tulip42/blender/phase-2/screenshots/13_terrace.png)
