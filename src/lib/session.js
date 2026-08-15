// lib/session.js
import crypto from 'crypto';
import Session from '@/models/Session';
import User from '@/models/User';
import dbConnect from './dbConnect';

const EXPIRY_DAYS = parseInt(process.env.SESSION_EXPIRY_DAYS || '7', 10);

export async function createSession(userId, userAgent = '') {
  await dbConnect();
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + EXPIRY_DAYS * 24 * 60 * 60 * 1000);

  await Session.create({ token, userId, userAgent, expiresAt });
  return { token, expiresAt };
}

export async function destroySession(token) {
  await dbConnect();
  if (token) await Session.deleteOne({ token });
}

// Used inside App Router server components/layouts — validates cookie against DB
export async function getSessionUser(token) {
  if (!token) return null;
  await dbConnect();

  const session = await Session.findOne({ token, expiresAt: { $gt: new Date() } });
  if (!session) return null;

  const user = await User.findById(session.userId).select('-password');
  if (!user || !user.isActive) return null;

  return user;
}