// src/lib/cookieHelpers.js
export function serializeCookie(name, value, options = {}) {
  const {
    httpOnly = false,
    secure = false,
    sameSite = 'lax',
    path = '/',
    maxAge,
  } = options;

  let cookie = `${name}=${encodeURIComponent(value)}`;
  cookie += `; Path=${path}`;
  if (maxAge !== undefined) cookie += `; Max-Age=${maxAge}`;
  if (httpOnly) cookie += `; HttpOnly`;
  if (secure) cookie += `; Secure`;
  if (sameSite) cookie += `; SameSite=${sameSite.charAt(0).toUpperCase() + sameSite.slice(1)}`;

  return cookie;
}