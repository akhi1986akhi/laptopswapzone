// src/app/dashboard/layout.js
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getSessionUser } from '@/lib/session';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';

// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default async function DashboardLayout({ children }) {
  const cookieStore = await cookies();
  const token = cookieStore.get(process.env.SESSION_COOKIE_NAME || 'tl_session')?.value;
  const user = await getSessionUser(token);

  if (!user) redirect('/login?redirect=/dashboard');

  return (
    <div className="flex min-h-screen bg-[#060810]">
      <DashboardSidebar user={user} role={user.role} />
      <main className="flex-1 p-6 md:p-10">{children}</main>
    </div>
  );
}