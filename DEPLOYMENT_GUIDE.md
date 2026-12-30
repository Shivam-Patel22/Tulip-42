# Deployment Guide — Tulip 42

## 1. Local Development

1. **Backend (`server/`):**
   - Copy `server/.env.example` to `server/.env` and set `MONGODB_URI`, `JWT_SECRET`, `CLIENT_ORIGIN`.
   - Run `cd server && npm install && npm run dev` (starts on `:5000`; falls back to static 42-flat catalog if MongoDB is offline).
2. **Frontend (`client/`):**
   - Copy `client/.env.example` to `client/.env` (`VITE_API_URL=http://localhost:5000`).
   - Run `cd client && npm install && npm run dev` (starts on `:5173`).

## 2. Production Target Architecture (Do Not Deploy Without Owner Approval)

- **Frontend:** Cloudflare Pages or Vercel (`cd client && npm run build` → `client/dist/`)
- **Backend:** Google Cloud Run (`asia-south1`, Mumbai)
- **Database:** MongoDB Atlas (`MONGODB_URI`)
- **3D Assets:** Cloudflare R2 (`building.glb`, `surroundings.glb`, `lobby.glb`, `terrace.glb`, `flat-L1.glb`..`flat-L3.glb`)
- **Domain:** `tulip42.com` (HTTPS enforced)
