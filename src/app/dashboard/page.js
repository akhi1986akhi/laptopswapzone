// src/app/dashboard/page.js
import { cookies } from 'next/headers';
import { getSessionUser } from '@/lib/session';
import AdminOverview from '@/components/dashboard/AdminOverview';
import BuyerOverview from '@/components/dashboard/BuyerOverview';
import SellerOverview from '@/components/dashboard/SellerOverview';
import { requireRole } from '@/lib/requireRole';


// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;


export default async function DashboardPage() {
  const cookieStore = await cookies();
   const user = await requireRole(['admin', 'buyer', 'seller']);
  if (user.role === 'admin') return <AdminOverview />;
  if (user.role === 'seller') return <SellerOverview />;
  return <BuyerOverview />;
}