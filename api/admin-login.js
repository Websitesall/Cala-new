import { USERNAME, PASSWORD, createSession, cookieHeader } from './_auth.js';

export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const data = req.body || {};
  if (String(data.username || '') !== USERNAME || String(data.password || '') !== PASSWORD) {
    return res.status(401).json({ error: 'Invalid username or password' });
  }
  res.setHeader('Set-Cookie', cookieHeader(createSession()));
  return res.status(200).json({ ok: true });
}
