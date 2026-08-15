// src/lib/apiAuth.js
import { getSessionUser } from './session';

const COOKIE_NAME = process.env.SESSION_COOKIE_NAME || 'tl_session';

export async function requireAdminApi(req, res) {
  const token = req.cookies[COOKIE_NAME];
  const user = await getSessionUser(token);

  if (!user) {
    res.status(401).json({ error: 'Unauthorized' });
    return null;
  }
  if (user.role !== 'admin') {
    res.status(403).json({ error: 'Forbidden — admin access required' });
    return null;
  }
  return user;
}