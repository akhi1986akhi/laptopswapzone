// src/pages/api/auth/login.js
import passport from '@/lib/passport';
import { createSession } from '@/lib/session';
import { serializeCookie } from '@/lib/cookieHelpers';

const COOKIE_NAME = process.env.SESSION_COOKIE_NAME || 'tl_session';
const EXPIRY_DAYS = parseInt(process.env.SESSION_EXPIRY_DAYS || '7', 10);

function authenticate(req, res) {
  return new Promise((resolve, reject) => {
    passport.authenticate('local', { session: false }, (err, user, info) => {
      if (err) return reject(err);
      resolve({ user, info });
    })(req, res);
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { user, info } = await authenticate(req, res);

    if (!user) {
      return res.status(401).json({ error: info?.message || 'Invalid credentials' });
    }

    const { token } = await createSession(user._id, req.headers['user-agent'] || '');

    res.setHeader(
      'Set-Cookie',
      serializeCookie(COOKIE_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: EXPIRY_DAYS * 24 * 60 * 60,
      })
    );

    return res.status(200).json({
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (error) {
    console.error('LOGIN_ERROR:', error);
    return res.status(500).json({ error: 'Login failed. Please try again.' });
  }
}