# CALA — Vercel deployment

## Deploy
Set the Vercel project Root Directory to `cala_site` (or upload the contents of `cala_site` as the project root).

The `vercel.json` file handles direct navigation/refreshes for `/admin`, `/reserve`, `/house`, `/kitchen`, `/visit`, and `/menu/*`.

## Admin credentials
Defaults for testing:
- Username: Admin
- Password: Admin@2026@Cala

For a live deployment, add these Vercel Environment Variables:
- ADMIN_USERNAME
- ADMIN_PASSWORD
- ADMIN_SECRET (use a long random secret)

## Reservation storage
The included Vercel API stores reservations in serverless memory for preview/testing. This is NOT durable storage. For production, connect a persistent database such as Neon/Postgres or Supabase and replace the in-memory array in `api/reservations.js` with database reads/writes.
