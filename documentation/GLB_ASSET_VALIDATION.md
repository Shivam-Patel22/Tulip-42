# GLB Asset Validation — Tulip 42

Each GLB in `D:\PROJECTS\Tulip42\blender\exports\` was imported into a clean Blender 5.3.1 scene and inspected via `bpy`.

| GLB File | Size (Bytes) | Size (MB) | Objects | Meshes | Materials | Flat IDs | Interior Instances | Non-Unit Scales |
|---|---|---|---|---|---|---|---|---|
| `building.glb` | `2,716,376` | `2.59 MB` | `4,682` | `4,640` | `68` | `42` (`A-101..B-703`) | `42` (`*_Interior`) | `0` |
| `surroundings.glb` | `308,564` | `0.29 MB` | `82` | `82` | `12` | `0` | `0` | `0` |
| `lobby.glb` | `125,888` | `0.12 MB` | `104` | `104` | `9` | `0` | `0` | `0` |
| `terrace.glb` | `25,368` | `0.02 MB` | `20` | `20` | `10` | `0` | `0` | `0` |
| `flat-L1.glb` | `479,992` | `0.46 MB` | `212` | `212` | `24` | `0` | `0` | `0` |
| `flat-L2.glb` | `181,840` | `0.17 MB` | `78` | `78` | `13` | `0` | `0` | `0` |
| `flat-L3.glb` | `193,716` | `0.18 MB` | `84` | `84` | `13` | `0` | `0` | `0` |
| **TOTAL** | **`4,031,744`** | **`3.85 MB`** | **`5,262`** | **`5,220`** | — | **`42`** | **`42`** | **`0`** |

## Loading Strategy
- **Initial-Load Group (`building.glb` + `surroundings.glb` + `terrace.glb`):** `~2.90 MB` (well under `< 10 MB` PRD budget).
- **Deferred / On-Demand Group (`lobby.glb`, `flat-L1.glb`, `flat-L2.glb`, `flat-L3.glb`):** `~0.93 MB` loaded only when entering Lobby or Cutaway/Walkthrough.
