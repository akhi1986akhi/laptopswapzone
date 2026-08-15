// src/pages/api/auth/logout.js
import { destroySession } from '@/lib/session';
import { serialize } from 'cookie';

const COOKIE_NAME = process.env.SESSION_COOKIE_NAME || 'tl_session';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const token = req.cookies[COOKIE_NAME];
  await destroySession(token);

  res.setHeader('Set-Cookie', serialize(COOKIE_NAME, '', { httpOnly: true, path: '/', maxAge: 0 }));
  res.status(200).json({ success: true });
}