// src/app/dashboard/users/page.js
import { requireRole } from '@/lib/requireRole';
import UsersTable from '@/components/dashboard/UsersTable';

// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default async function UsersPage() {
  await requireRole(['admin']); // buyer/seller yahan /unauthorized pe chale jayenge

  return (
    <div>
      <span className="font-mono text-xs tracking-[0.25em] text-[#FF6B6B]">// USER_MANAGEMENT</span>
      <h1 className="font-display text-2xl md:text-3xl font-semibold text-[#F5F7FA] mt-2 mb-8">Users</h1>
      <UsersTable />
    </div>
  );
}