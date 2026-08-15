// src/components/dashboard/UsersTable.js
"use client";
import React, { useState, useEffect, useCallback } from 'react';

const roleAccents = { admin: "#FF6B6B", buyer: "#4C8DFF", seller: "#B4FF39" };

export default function UsersTable() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [savingId, setSavingId] = useState(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams({ page: String(page), limit: '10' });
      if (search) params.set('search', search);
      if (roleFilter) params.set('role', roleFilter);

      const res = await fetch(`/api/admin/users?${params.toString()}`);
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Failed to load users');

      setUsers(data.users);
      setTotalPages(data.totalPages);
      setTotal(data.total);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [page, search, roleFilter]);

  useEffect(() => {
    const timeout = setTimeout(fetchUsers, 350); // debounce search
    return () => clearTimeout(timeout);
  }, [fetchUsers]);

  const handleRoleChange = async (id, newRole) => {
    setSavingId(id);
    try {
      const res = await fetch(`/api/admin/users/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: newRole }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setUsers((prev) => prev.map((u) => (u._id === id ? data.user : u)));
    } catch (err) {
      alert(err.message);
    } finally {
      setSavingId(null);
    }
  };

  const handleToggleActive = async (id, currentStatus) => {
    setSavingId(id);
    try {
      const res = await fetch(`/api/admin/users/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !currentStatus }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setUsers((prev) => prev.map((u) => (u._id === id ? data.user : u)));
    } catch (err) {
      alert(err.message);
    } finally {
      setSavingId(null);
    }
  };

  const handleDelete = async (id) => {
    setSavingId(id);
    try {
      const res = await fetch(`/api/admin/users/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setUsers((prev) => prev.filter((u) => u._id !== id));
      setTotal((t) => t - 1);
      setConfirmDelete(null);
    } catch (err) {
      alert(err.message);
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="flex-1 px-4 py-2.5 bg-[#10141F] text-[#F5F7FA] text-sm border border-[#232838] focus:border-[#4C8DFF] focus:outline-none placeholder:text-[#5A6178]"
        />
        <div className="flex gap-2">
          {['', 'admin', 'buyer', 'seller'].map((r) => (
            <button
              key={r || 'all'}
              onClick={() => { setRoleFilter(r); setPage(1); }}
              className="font-mono text-xs tracking-[0.05em] px-3 py-2.5 border transition-all duration-200"
              style={{
                borderColor: roleFilter === r ? "#4C8DFF" : "#232838",
                color: roleFilter === r ? "#4C8DFF" : "#8992A9",
              }}
            >
              {r ? r.toUpperCase() : 'ALL'}
            </button>
          ))}
        </div>
      </div>

      <p className="font-mono text-[11px] tracking-[0.1em] text-[#8992A9] mb-4">
        {loading ? 'LOADING...' : `${total} USERS_FOUND`}
      </p>

      {error && (
        <div className="mb-4 px-4 py-3 bg-[#1A0E12] border border-[#3A1520] text-sm text-[#FF6B6B]">
          {error}
        </div>
      )}

      {/* Table */}
      <div className="border border-[#232838] overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#232838] bg-[#0A0E17]">
              <th className="text-left px-4 py-3 font-mono text-[10px] tracking-[0.1em] text-[#8992A9]">NAME</th>
              <th className="text-left px-4 py-3 font-mono text-[10px] tracking-[0.1em] text-[#8992A9]">EMAIL</th>
              <th className="text-left px-4 py-3 font-mono text-[10px] tracking-[0.1em] text-[#8992A9]">ROLE</th>
              <th className="text-left px-4 py-3 font-mono text-[10px] tracking-[0.1em] text-[#8992A9]">STATUS</th>
              <th className="text-left px-4 py-3 font-mono text-[10px] tracking-[0.1em] text-[#8992A9]">JOINED</th>
              <th className="text-right px-4 py-3 font-mono text-[10px] tracking-[0.1em] text-[#8992A9]">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {!loading && users.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-10 text-[#8992A9] text-sm">No users found</td>
              </tr>
            )}
            {users.map((u) => (
              <tr key={u._id} className="border-b border-[#161B2B] last:border-b-0">
                <td className="px-4 py-3 text-[#F5F7FA]">{u.name}</td>
                <td className="px-4 py-3 text-[#8992A9]">{u.email}</td>
                <td className="px-4 py-3">
                  <select
                    value={u.role}
                    disabled={savingId === u._id}
                    onChange={(e) => handleRoleChange(u._id, e.target.value)}
                    className="bg-[#10141F] border font-mono text-xs px-2 py-1.5 focus:outline-none disabled:opacity-50"
                    style={{ borderColor: roleAccents[u.role], color: roleAccents[u.role] }}
                  >
                    <option value="admin">ADMIN</option>
                    <option value="buyer">BUYER</option>
                    <option value="seller">SELLER</option>
                  </select>
                </td>
                <td className="px-4 py-3">
                  <button
                    disabled={savingId === u._id}
                    onClick={() => handleToggleActive(u._id, u.isActive)}
                    className="flex items-center gap-2 disabled:opacity-50"
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: u.isActive ? "#B4FF39" : "#5A6178" }}
                    />
                    <span className="font-mono text-[11px] tracking-[0.05em] text-[#8992A9]">
                      {u.isActive ? 'ACTIVE' : 'DISABLED'}
                    </span>
                  </button>
                </td>
                <td className="px-4 py-3 text-[#8992A9] font-mono text-xs">
                  {new Date(u.createdAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-3 text-right">
                  {confirmDelete === u._id ? (
                    <span className="inline-flex items-center gap-2">
                      <button
                        onClick={() => handleDelete(u._id)}
                        disabled={savingId === u._id}
                        className="font-mono text-[11px] tracking-[0.05em] text-[#FF6B6B] hover:underline"
                      >
                        CONFIRM
                      </button>
                      <button
                        onClick={() => setConfirmDelete(null)}
                        className="font-mono text-[11px] tracking-[0.05em] text-[#8992A9] hover:underline"
                      >
                        CANCEL
                      </button>
                    </span>
                  ) : (
                    <button
                      onClick={() => setConfirmDelete(u._id)}
                      className="font-mono text-[11px] tracking-[0.05em] text-[#8992A9] hover:text-[#FF6B6B] transition-colors duration-200"
                    >
                      DELETE
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="font-mono text-xs px-3 py-2 border border-[#232838] text-[#8992A9] hover:text-[#4C8DFF] disabled:opacity-30 transition-colors duration-200"
          >
            PREV
          </button>
          <span className="font-mono text-xs text-[#8992A9] px-3">
            {page} / {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="font-mono text-xs px-3 py-2 border border-[#232838] text-[#8992A9] hover:text-[#4C8DFF] disabled:opacity-30 transition-colors duration-200"
          >
            NEXT
          </button>
        </div>
      )}
    </div>
  );
}