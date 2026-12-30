# API Documentation — Tulip 42

Base URL: `http://localhost:5000` (local) / `VITE_API_URL` (production)

| Method & Path | Access | Description |
|---|---|---|
| `GET /api/health` | Public | Returns `{ ok, dbConnected }` |
| `GET /api/flats` | Public | Lists all 42 flats (`A-101..B-703`) with `wing`, `floor`, `position`, `facing`, `layout`, `rooms`, and nullable `areaSqft`, `price`, `status` (`null` until client-supplied) |
| `GET /api/flats/:number` | Public | Fetches a single flat by number (e.g. `A-201`) |
| `PATCH /api/flats/:number` | Admin (Bearer JWT) | Updates `areaSqft`, `price`, or `status` |
| `POST /api/enquiries` | Public (Rate-limited: 10 req / 15 min) | Saves `{ name, phone, flatNumber }` |
| `GET /api/enquiries` | Admin (Bearer JWT) | Lists submitted enquiries |
| `POST /api/auth/login` | Public (Rate-limited: 10 req / 15 min) | Returns `{ token }` for valid admin credentials |
