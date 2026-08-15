// src/pages/api/auth/me.js
import { getSessionUser } from '@/lib/session';

const COOKIE_NAME = process.env.SESSION_COOKIE_NAME || 'tl_session';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const token = req.cookies[COOKIE_NAME];
  const user = await getSessionUser(token);
  if (!user) return res.status(401).json({ user: null });
  res.status(200).json({ user });
}