import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { FaUsers, FaUserShield, FaUserCheck, FaUserSlash } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import toast from "react-hot-toast";

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/users/all`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Error fetching users:", error);
      toast.error("Failed to load user accounts.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleBlockUser = (email, currentBlocked) => {
    const action = currentBlocked ? "unblock" : "block";
    if (window.confirm(`Are you sure you want to ${action} ${email}?`)) {
      const token = localStorage.getItem("token");
      axios
        .put(
          `${import.meta.env.VITE_BACKEND_URL}/api/users/block/${email}`,
          {},
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        )
        .then(() => {
          toast.success(`User ${action}ed successfully.`);
          fetchUsers();
        })
        .catch((err) => {
          console.error(err);
          toast.error("Failed to update user status.");
        });
    }
  };

  const filteredUsers = useMemo(() => {
    if (!search.trim()) return users;
    const q = search.toLowerCase();
    return users.filter(
      (u) =>
        u.email?.toLowerCase().includes(q) ||
        u.firstname?.toLowerCase().includes(q) ||
        u.lastname?.toLowerCase().includes(q) ||
        u.phoneNumber?.toLowerCase().includes(q)
    );
  }, [users, search]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
            Account Governance
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Registered Users & Clients
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Total {users.length} registered accounts
          </p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg">
        <div className="relative w-full sm:w-80">
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs" />
          <input
            type="text"
            placeholder="Search by name, email, or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-700/80 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
          />
        </div>
        <div className="text-xs text-slate-400">
          Showing <strong className="text-white">{filteredUsers.length}</strong> accounts
        </div>
      </div>

      {/* Users Table */}
      {loading ? (
        <div className="h-64 bg-slate-900/40 rounded-3xl animate-pulse border border-slate-800 flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filteredUsers.length === 0 ? (
        <div className="text-center py-16 bg-slate-900/50 rounded-3xl border border-slate-800 text-slate-400 space-y-2">
          <FaUsers className="text-3xl mx-auto opacity-30" />
          <p className="text-sm">No user accounts found matching query.</p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-slate-900/90 border border-slate-800 rounded-3xl shadow-xl">
          <table className="w-full table-auto text-xs text-left">
            <thead className="bg-slate-950/80 text-slate-400 uppercase tracking-wider text-[10px] border-b border-slate-800">
              <tr>
                <th className="px-5 py-4">User</th>
                <th className="px-4 py-4">Email Address</th>
                <th className="px-4 py-4">Role</th>
                <th className="px-4 py-4">Phone</th>
                <th className="px-4 py-4">Delivery Address</th>
                <th className="px-4 py-4">Account Status</th>
                <th className="px-4 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredUsers.map((u) => {
                const isBlocked = !!u.isBlocked;
                return (
                  <tr key={u._id} className="hover:bg-slate-800/40 transition">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        {u.profilePicture ? (
                          <img
                            src={u.profilePicture}
                            alt="avatar"
                            className="w-9 h-9 rounded-full object-cover border border-slate-700 shrink-0"
                            onError={(e) => {
                              e.target.style.display = "none";
                            }}
                          />
                        ) : (
                          <div className="w-9 h-9 rounded-full bg-slate-800 text-slate-300 font-bold flex items-center justify-center text-xs shrink-0">
                            {u.firstname ? u.firstname[0].toUpperCase() : "U"}
                          </div>
                        )}
                        <span className="font-semibold text-white">
                          {u.firstname} {u.lastname}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-slate-300">{u.email}</td>
                    <td className="px-4 py-3 capitalize">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          u.role === "admin"
                            ? "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                            : "bg-slate-800 text-slate-300 border border-slate-700"
                        }`}
                      >
                        {u.role || "customer"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-400">
                      {u.phone || u.phoneNumber || "-"}
                    </td>
                    <td className="px-4 py-3 text-slate-400 max-w-xs truncate">
                      {u.address || "-"}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                          isBlocked
                            ? "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                            : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        }`}
                      >
                        {isBlocked ? "● Blocked" : "● Active"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => handleBlockUser(u.email, isBlocked)}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold transition border ${
                          isBlocked
                            ? "bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-white border-emerald-500/30"
                            : "bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white border-rose-500/30"
                        }`}
                      >
                        {isBlocked ? "Unblock Account" : "Block User"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
