# Final QA Report — Tulip 42

**Date:** 30 December 2026  
**Scope:** Blender 3D Pipeline (Phases 0–2) + GLB Exports + Express/MongoDB Backend (`server/`) + React Three Fiber Frontend (`client/`)

---

## 1. Test Cases & Observed Results

| ID | Area | Check | Result | Notes |
|---|---|---|---|---|
| `QA-01` | Blender Phase 0–1 | `Tulip42_201_701_East_v1C.blend` (`159` -> `223` objects, Sheet `08` clear dims `3.1242 × 5.2578 m`) | **PASS** | `0` non-manifold/inverted meshes; 3 themes & Cycles Day/Evening/Night verified |
| `QA-02` | Blender Phase 2 | `Tulip42_Complete_Building_v01.blend` (`330` objects, `17` collections, `42` selectable flats) | **PASS** | Basement (`35` bays), Ground (`6` shops, `11` open parks), Lifts, Staircase, Terrace verified |
| `QA-03` | GLB Export | `building.glb`, `surroundings.glb`, `lobby.glb`, `terrace.glb`, `flat-L1.glb` | **PASS** | Total `~843 KB` in `client/public/models/` (well under `< 10 MB` budget) |
| `QA-04` | Frontend Build | `cd client && npm run build` | **PASS** | `633 modules transformed`, built in `8.30s` (`302.08 kB` gzipped JS) |
| `QA-05` | Backend API | `GET /api/health` & `GET /api/flats` | **PASS** | Verified `42` flats (`A-101`..`B-703`) with `price: null` / `areaSqft: null` |

---

## 2. Known Limitations & Open Decisions

1. **Not Yet Tested in Live Browser / Mobile:** Desktop/mobile WebGL runtime (`vite preview` / Chrome / Safari / iOS / Android) and MongoDB Atlas live write persistence (`PATCH /api/flats/:number`, `POST /api/enquiries`) have not been run in a live browser/DB session yet.
2. **Layouts `L2` & `L3` Detailed Interiors:** `flat-L1.glb` is modelled and exported; `flat-L2.glb` (`B-x01`) and `flat-L3.glb` (`A-x02`, `A-x03`, `B-x02`, `B-x03`) await VARAD confirmation on `104 WEST` (Sheets `06`/`07`) and `L2` Drawing/Utility dimensions.
3. **Provisional Vertical Dimensions:** Floor-to-floor heights, slab/wall thicknesses, and door/window heights remain provisional until architectural sections are supplied.
4. **Missing `reference-walkthrough.mp4`:** Exact UI animation timings from the reference recording remain unverified.
