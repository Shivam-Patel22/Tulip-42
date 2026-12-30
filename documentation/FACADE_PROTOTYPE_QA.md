# Facade Prototype QA — Tulip 42 (`Tulip42_Facade_Prototype.blend`)

**Prototype Blend:** `D:\PROJECTS\Tulip42\blender\phase-2\prototype\Tulip42_Facade_Prototype.blend`  
**2K Cycles Render:** `D:\PROJECTS\Tulip42\blender\phase-2\prototype\Final_Facade_Render.png` (`2048×1536`, `3.03 MB`, Cycles + `AgX` + OpenImageDenoise + `MULTIPLE_SCATTERING` sky)  
**Side-by-Side Comparison:** `D:\PROJECTS\Tulip42\blender\phase-2\prototype\Original_vs_Blender_Comparison.png`

---

## Side-by-Side Comparison vs `Fv_Front Day  R2.jpg`

| Element | Matched in Prototype | Discrepancies / Notes for Full Scaling |
|---|---|---|
| **Facade Piers & Reveals** | Chamfered cream-stucco piers (`Mat_Proto_CreamStucco` with procedural noise bump) + horizontal reveal grooves (`Pier_*_Groove_*`) at every floor line | Prototype shows 1 representative bay (2 flanking piers); full building will assemble all 4 stepped front bays |
| **Balcony Soffits & Lights** | Wood-toned balcony soffits (`Mat_Proto_SoffitWood`) + 3 recessed warm downlights + terracotta fascia (`Mat_Proto_Terracotta`) | Warm downlights are subtle in bright daylight (as in reference); will glow strongly in Evening/Night presets |
| **Sliding Doors & Interior Depth** | 3-panel dark aluminium sliding doors (`Mat_Proto_DarkAluminium`) + transmissive architectural glass (`Mat_Proto_ArchGlass`) + sheer curtains & interior walls behind | Matches glass reflection + interior depth cleanly |
| **Railings** | Top handrail + 5 horizontal bars + 5 vertical stanchions | Clean open metal profile |
| **Greenery** | Terracotta planters + trailing hanging vines + potted palms on alternating floors | Vine leaf count (`14` stems/planter) can be increased to `24–30` stems for fuller bushiness when scaling |
| **Camera Framing** | `Cam_Proto_Front` (`35 mm` at `y = -22.5 m`) | Cropped ground shopfront and top parapet; pull back to `y = -34 m` (or `26 mm` lens) for full-height building shots |

**Recommendation:** Prototype quality is ready for approval to scale across all 4 front bays, sides, rear, and full building.
