// src/lib/requireRole.js
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getSessionUser } from './session';

export async function requireRole(allowedRoles) {
  const cookieStore = await cookies();
  const token = cookieStore.get(process.env.SESSION_COOKIE_NAME || 'tl_session')?.value;
  const user = await getSessionUser(token);

  if (!user) redirect('/login');
  if (!allowedRoles.includes(user.role)) redirect('/unauthorized');

  return user;
}