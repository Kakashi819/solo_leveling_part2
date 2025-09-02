# Solo Leveling (Express + Postgres + React)

This repo contains a production-ready Express API and a minimal React frontend to serve Solo Leveling chapters (0..179) as PDFs stored in Google Cloud Storage. The API streams PDFs with HTTP Range support when the client requests it and falls back to full download otherwise.

## Backend

- Node.js Express app with security and perf middlewares
- Postgres for chapter metadata
- Streams PDFs from GCS with Range support

Environment: copy `backend/.env.example` to `backend/.env` and fill values.

Key env vars:
- DATABASE_URL
- GCP_PROJECT_ID, GCS_BUCKET_NAME
- GOOGLE_APPLICATION_CREDENTIALS (if not using ADC)
- CORS_ORIGIN (e.g., http://localhost:5173)
	- Note: also used to allow embedding via CSP frame-ancestors

Provision DB and data:
- Run migrations: npm run migrate
- Seed chapters (0..179): npm run seed

Start API:
- Dev: npm run dev
- Prod: npm start

Endpoints:
- GET /api/chapters -> list metadata
- GET /api/chapters/:id/pdf -> stream/download a chapter PDF

## Frontend

Vite + React app. Configure `VITE_API_BASE` in `frontend/.env`.

Scripts:
- npm run dev (port 5173)
- npm run build
- npm run preview

The UI lists chapters and embeds the PDF in an iframe pointing to the backend `/api/chapters/:id/pdf` endpoint, which supports streaming.

## Notes

- Update `backend/scripts/run-seed.js` if your GCS object keys use a different naming scheme.
- Ensure the service account has read access to the GCS bucket objects.
- For production, put the API behind a reverse proxy (e.g., Nginx) and enable logging/monitoring.