import crypto from 'node:crypto';

export const USERNAME = process.env.ADMIN_USERNAME || 'Admin';
export const PASSWORD = process.env.ADMIN_PASSWORD || 'Admin@2026@Cala';
const SECRET = process.env.ADMIN_SECRET || 'cala-development-secret-change-me';

function sign(value) {
  return crypto.createHmac('sha256', SECRET).update(value).digest('hex');
}

export function createSession() {
  const payload = Buffer.from(JSON.stringify({ user: USERNAME, exp: Date.now() + 86400000 })).toString('base64url');
  return `${payload}.${sign(payload)}`;
}

export function validSession(req) {
  const cookie = String(req.headers.cookie || '').split(';').map(v => v.trim()).find(v => v.startsWith('cala_admin='));
  if (!cookie) return false;
  const token = decodeURIComponent(cookie.slice('cala_admin='.length));
  const [payload, signature] = token.split('.');
  const expected = sign(payload || '');
  if (!payload || !signature || signature.length !== expected.length) return false;
  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
    return data.user === USERNAME && Number(data.exp) > Date.now();
  } catch { return false; }
}

export function cookieHeader(token) {
  return `cala_admin=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=86400; Secure`;
}
