const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = Number(process.env.PORT || 3000);
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'Admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin@2026@Cala';
const ROOT = __dirname;
const DIST = path.join(ROOT, 'dist');
const DATA_DIR = path.join(ROOT, 'data');
const DATA_FILE = path.join(DATA_DIR, 'reservations.json');
const sessions = new Set();

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]');

function readReservations() {
  try { return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); } catch { return []; }
}
function writeReservations(items) {
  const tmp = DATA_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(items, null, 2));
  fs.renameSync(tmp, DATA_FILE);
}
function json(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(body));
}
function body(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', c => { raw += c; if (raw.length > 1e6) req.destroy(); });
    req.on('end', () => { try { resolve(raw ? JSON.parse(raw) : {}); } catch (e) { reject(e); } });
    req.on('error', reject);
  });
}
function cookie(req, name) {
  const match = (req.headers.cookie || '').split(';').map(v => v.trim()).find(v => v.startsWith(name + '='));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : '';
}
function authenticated(req) { return sessions.has(cookie(req, 'cala_admin')); }
function requireAuth(req, res) { if (!authenticated(req)) { json(res, 401, { error: 'Unauthorized' }); return false; } return true; }

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

    if (url.pathname === '/api/admin/login' && req.method === 'POST') {
      const data = await body(req);
      if (String(data.username || '') !== ADMIN_USERNAME || String(data.password || '') !== ADMIN_PASSWORD) return json(res, 401, { error: 'Invalid username or password' });
      const token = crypto.randomBytes(32).toString('hex');
      sessions.add(token);
      res.writeHead(200, { 'Set-Cookie': `cala_admin=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=86400`, 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ ok: true }));
    }
    if (url.pathname === '/api/admin/logout' && req.method === 'POST') {
      sessions.delete(cookie(req, 'cala_admin'));
      res.writeHead(200, { 'Set-Cookie': 'cala_admin=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0', 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ ok: true }));
    }
    if (url.pathname === '/api/reservations' && req.method === 'POST') {
      const data = await body(req);
      const required = ['name', 'email', 'date', 'time', 'guests'];
      if (required.some(k => !String(data[k] || '').trim())) return json(res, 400, { error: 'Missing required reservation details' });
      const reservation = {
        id: crypto.randomUUID(), createdAt: new Date().toISOString(),
        name: String(data.name).trim(), email: String(data.email).trim(), phone: String(data.phone || '').trim(),
        date: String(data.date).trim(), time: String(data.time).trim(), guests: String(data.guests).trim(),
        note: String(data.note || '').trim(), status: 'new'
      };
      const items = readReservations(); items.unshift(reservation); writeReservations(items);
      return json(res, 201, { ok: true, id: reservation.id });
    }
    if (url.pathname === '/api/reservations' && req.method === 'GET') {
      if (!requireAuth(req, res)) return;
      return json(res, 200, readReservations());
    }
    const match = url.pathname.match(/^\/api\/reservations\/([^/]+)$/);
    if (match && req.method === 'PATCH') {
      if (!requireAuth(req, res)) return;
      const data = await body(req);
      if (!['new', 'confirmed', 'cancelled'].includes(data.status)) return json(res, 400, { error: 'Invalid status' });
      const items = readReservations(); const item = items.find(r => r.id === match[1]);
      if (!item) return json(res, 404, { error: 'Reservation not found' });
      item.status = data.status; writeReservations(items); return json(res, 200, item);
    }

    if (!fs.existsSync(DIST)) return json(res, 503, { error: 'Website is not built yet' });
    let pathname = decodeURIComponent(url.pathname);
    if (pathname === '/admin') pathname = '/index.html';
    let file = path.join(DIST, pathname);
    if (!file.startsWith(DIST)) return json(res, 403, { error: 'Forbidden' });
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(DIST, 'index.html');
    const ext = path.extname(file).toLowerCase();
    const types = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.svg':'image/svg+xml', '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.webp':'image/webp', '.ico':'image/x-icon', '.woff2':'font/woff2' };
    res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  } catch (e) { console.error(e); json(res, 500, { error: 'Server error' }); }
});

server.listen(PORT, () => console.log(`CALA server listening on ${PORT}`));
