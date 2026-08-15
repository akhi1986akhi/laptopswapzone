// app/unauthorized/page.js
// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#060810] px-4">
      <div className="text-center">
        <span className="font-mono text-xs tracking-[0.25em] text-[#FF6B6B]">// 403</span>
        <h1 className="font-display text-3xl font-semibold text-[#F5F7FA] mt-3 mb-2">Not authorized</h1>
        <p className="text-sm text-[#8992A9] mb-6">You don&apos;t have access to this page.</p>
        <a href="/" className="font-mono text-xs tracking-[0.1em] text-[#4C8DFF] hover:text-[#F5F7FA]">← BACK_TO_HOME</a>
      </div>
    </div>
  );
}