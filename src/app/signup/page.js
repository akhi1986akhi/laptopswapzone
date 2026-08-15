// app/signup/page.js — buyer/seller only, matches login's visual language
"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'buyer' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Signup failed');
        return;
      }

      router.push('/login');
    } catch {
      setError('Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#060810] px-4 py-16">
      <div
        className="w-full max-w-sm bg-[#10141F] border border-[#232838] p-8"
        style={{ clipPath: 'polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 0 100%)' }}
      >
        <span className="font-mono text-xs tracking-[0.25em] text-[#4C8DFF]">// CREATE_ACCOUNT</span>
        <h1 className="font-display text-2xl font-semibold text-[#F5F7FA] mt-2 mb-6">Sign up</h1>

        {error && (
          <div className="mb-5 px-4 py-3 bg-[#1A0E12] border border-[#3A1520] text-sm text-[#FF6B6B]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-mono text-[11px] tracking-[0.1em] text-[#8992A9] mb-2">I WANT TO</label>
            <div className="grid grid-cols-2 gap-2">
              {['buyer', 'seller'].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, role: r }))}
                  className="font-mono text-xs tracking-[0.05em] px-3 py-3 border transition-all duration-200"
                  style={{
                    borderColor: form.role === r ? "#4C8DFF" : "#232838",
                    color: form.role === r ? "#4C8DFF" : "#8992A9",
                  }}
                >
                  {r === 'buyer' ? 'BUY LAPTOPS' : 'SELL LAPTOPS'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-mono text-[11px] tracking-[0.1em] text-[#8992A9] mb-2">NAME</label>
            <input
              required
              type="text"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="w-full px-4 py-3 bg-[#0A0E17] text-[#F5F7FA] text-sm border border-[#232838] focus:border-[#4C8DFF] focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-mono text-[11px] tracking-[0.1em] text-[#8992A9] mb-2">EMAIL</label>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className="w-full px-4 py-3 bg-[#0A0E17] text-[#F5F7FA] text-sm border border-[#232838] focus:border-[#4C8DFF] focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-mono text-[11px] tracking-[0.1em] text-[#8992A9] mb-2">PASSWORD</label>
            <input
              required
              type="password"
              minLength={8}
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
              className="w-full px-4 py-3 bg-[#0A0E17] text-[#F5F7FA] text-sm border border-[#232838] focus:border-[#4C8DFF] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#4C8DFF] hover:bg-[#3A7AE8] disabled:opacity-50 text-[#060810] px-6 py-3.5 text-sm font-semibold transition-colors duration-200"
          >
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="text-sm text-[#8992A9] mt-6 text-center">
          Already have an account?{' '}
          <a href="/login" className="text-[#4C8DFF] hover:text-[#F5F7FA]">Log in</a>
        </p>
      </div>
    </div>
  );
}