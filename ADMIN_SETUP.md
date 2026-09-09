# CALA Admin Panel & Reservations

## What was added
- Customer reservations are submitted to `POST /api/reservations`.
- Reservations are saved to `data/reservations.json` on the server.
- Admin panel is available at `/admin`.
- Admin login is protected by the `ADMIN_USERNAME=Admin
ADMIN_PASSWORD` environment variable.
- Admin can view new/all/confirmed reservations and mark requests as confirmed, cancelled, or new.

## cPanel / Node.js deployment
1. Upload the project files and run `npm install` on the server.
2. Build the frontend with `npm run build`.
3. Set the Node.js application startup file to `server.cjs`.
4. Set environment variable `ADMIN_PASSWORD` to a strong private password.
5. Set the application's document/root directory to this project and start/restart the Node.js app.
6. Open `https://YOUR-DOMAIN/admin` to manage reservations.

The reservation file is `data/reservations.json`; make sure the Node process has write permission to the `data` folder.

## Important
This is a server-backed reservation panel. Do not deploy only the Vite `dist` folder if you want reservations to reach the admin panel; the Node server must be running because it provides the `/api/reservations` endpoints.


## Default admin login
Username: `Admin`
Password: `Admin@2026@Cala`

You can override these with `ADMIN_USERNAME` and `ADMIN_PASSWORD` environment variables on cPanel.
