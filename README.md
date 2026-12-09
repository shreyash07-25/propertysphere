# PropertySphere

A small full-stack property and rental management app.

- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS, Lucide icons
- **Backend:** Node.js + Express, in-memory arrays (no database)

## Setup and run

You need Node.js 18 or newer. Run the backend and frontend in two terminals.

**Terminal 1: backend (http://localhost:5000)**

```bash
cd backend
npm install
npm start
```

**Terminal 2: frontend (http://localhost:3000)**

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000. For a production build, run `npm run build` then `npm start` in `frontend`.

If the backend runs on another address, copy `frontend/.env.example` to `frontend/.env.local` and change `NEXT_PUBLIC_API_URL`.

## API endpoints (exactly four)

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/dashboard` | Dashboard statistics and recent activity |
| GET | `/api/properties` | All properties |
| POST | `/api/properties` | Add a property (validated, gets a unique ID) |
| GET | `/api/maintenance` | Maintenance requests |

POST body: `{ "name", "location", "type": "Residential" | "Commercial", "monthlyRent": number, "available": boolean }`.
Invalid input returns `400` with `{ "error": "..." }`.

## What uses what

| Page | Data source |
|---|---|
| Dashboard | Backend `GET /api/dashboard` |
| Properties (list and Add Property form) | Backend `GET` and `POST /api/properties` |
| Leases | Static sample data in `frontend/lib/leases.ts` (no API) |
| Maintenance | Backend `GET /api/maintenance` |

## Folder structure

```
propertysphere/
├── backend/   server.js (routes), data.js (sample arrays), package.json
├── frontend/  app/ (4 pages + layout), components/, lib/ (api helper, lease data)
└── README.md
```

## Known limitations

- Data is stored in memory: added properties disappear when the backend restarts.
- Leases and maintenance are read-only; there is no way to add or edit them.
- The dashboard's active lease count comes from the backend's copy of the lease data, which duplicates the frontend's static lease list.
- No authentication, no editing or deleting properties, no pagination.
