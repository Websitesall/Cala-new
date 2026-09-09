import crypto from 'node:crypto';
import { validSession } from './_auth.js';

// Preview/testing storage. Vercel serverless instances are not persistent storage.
let reservations = globalThis.__calaReservations || [];
globalThis.__calaReservations = reservations;

export default async function handler(req, res) {
  try {
    const id = typeof req.query?.id === 'string' ? req.query.id : '';
    const data = req.body && typeof req.body === 'object' ? req.body : {};

    if (req.method === 'POST') {
      const required = ['name', 'email', 'date', 'time', 'guests'];
      if (required.some(k => !String(data[k] || '').trim())) return res.status(400).json({ error: 'Missing required reservation details' });
      const reservation = {
        id: crypto.randomUUID(), createdAt: new Date().toISOString(),
        name: String(data.name).trim(), email: String(data.email).trim(), phone: String(data.phone || '').trim(),
        date: String(data.date).trim(), time: String(data.time).trim(), guests: String(data.guests).trim(),
        note: String(data.note || '').trim(), status: 'new'
      };
      reservations.unshift(reservation);
      return res.status(201).json({ ok: true, id: reservation.id });
    }

    if (!validSession(req)) return res.status(401).json({ error: 'Unauthorized' });

    if (req.method === 'GET') return res.status(200).json(reservations);

    if (req.method === 'PATCH') {
      if (!id) return res.status(400).json({ error: 'Missing reservation id' });
      if (!['new', 'confirmed', 'cancelled'].includes(data.status)) return res.status(400).json({ error: 'Invalid status' });
      const item = reservations.find(r => r.id === id);
      if (!item) return res.status(404).json({ error: 'Reservation not found' });
      item.status = data.status;
      return res.status(200).json(item);
    }

    res.setHeader('Allow', 'GET,POST,PATCH');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Server error' });
  }
}
