# Visual Quality Gap Report v03 — Tulip 42 (`v02` vs Original Renders)

**Audited File:** `D:\PROJECTS\Tulip42\blender\phase-2\Tulip42_Complete_Building_Professional_v02.blend`  
**Benchmark Reference:** `Fv_Front Day  R2.jpg` (Original VARAD / Render Studio 2K+ front daylight render)

## Why `v02` Still Looked Basic Compared to `Fv_Front Day  R2.jpg`

1. **Flat Untextured Materials:** `v02` used uniform solid `Base Color` values on `Principled BSDF` without procedural stucco micro-bump/roughness variation, wood grain on balcony soffits, or realistic sky/HDRI reflections on glass.
2. **Missing Architectural Reveal Grooves & Bevels:** `v02` facade piers were sharp-edged boxes without chamfered edges or recessed horizontal reveal grooves at floor slab lines.
3. **Low-Detail Greenery:** `v02` balcony foliage used 2 icospheres instead of **trailing hanging vines** and **upright potted tropical/palm plants** visible on alternating balconies in `Fv_Front Day  R2.jpg`.
4. **No Interior Depth Behind Glazing:** `v02` sliding doors sat in front of flat grey boxes without recessed room depth, sheer curtains, or interior ceiling/wall bounce behind the glass.
5. **World Lighting:** `v02` used a flat solid-color `Background` node instead of a physical **Nishita Sky** (`ShaderNodeTexSky`) + **AgX** tone mapping, resulting in flat sky reflections and washed-out contrast.
6. **Low-Resolution Preview:** `v02` was rendered at `960×540` `24 samples` instead of a crisp **2K (`2048px+`)** denoised Cycles render.
