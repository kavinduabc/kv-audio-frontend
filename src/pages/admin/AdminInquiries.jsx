import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { FaTrash, FaSearch, FaComments, FaReply, FaCheckCircle, FaClock } from "react-icons/fa";

export default function AdminInquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [replyModalItem, setReplyModalItem] = useState(null);
  const [replyText, setReplyText] = useState("");

  const fetchInquiries = () => {
    const token = localStorage.getItem("token");
    setLoading(true);
    axios(`${import.meta.env.VITE_BACKEND_URL}/api/inquiry`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        setInquiries(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        console.error("Inquiries fetch error:", err);
        toast.error("Failed to load inquiries.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleDeleteInquiry = (id) => {
    if (window.confirm("Are you sure you want to delete this inquiry?")) {
      const token = localStorage.getItem("token");
      axios
        .delete(`${import.meta.env.VITE_BACKEND_URL}/api/inquiry/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then(() => {
          setInquiries((prev) => prev.filter((inq) => inq.id !== id && inq._id !== id));
          toast.success("Inquiry deleted successfully.");
        })
        .catch((err) => {
          console.error(err);
          toast.error("Failed to delete inquiry.");
        });
    }
  };

  const filtered = useMemo(() => {
    if (!search.trim()) return inquiries;
    const q = search.toLowerCase();
    return inquiries.filter(
      (it) =>
        it.email?.toLowerCase().includes(q) ||
        it.phone?.toLowerCase().includes(q) ||
        it.message?.toLowerCase().includes(q)
    );
  }, [inquiries, search]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
            Client Communications
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Customer Inquiries & Feedback
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Total {inquiries.length} submitted messages
          </p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex items-center justify-between shadow-lg">
        <div className="relative w-full sm:w-80">
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs" />
          <input
            type="text"
            placeholder="Search inquiries by email, phone, message..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-700/80 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
          />
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="h-64 bg-slate-900/40 rounded-3xl animate-pulse border border-slate-800 flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 bg-slate-900/50 rounded-3xl border border-slate-800 text-slate-400 space-y-2">
          <FaComments className="text-3xl mx-auto opacity-30" />
          <p className="text-sm">No inquiries found matching your query.</p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-slate-900/90 border border-slate-800 rounded-3xl shadow-xl">
          <table className="w-full table-auto text-xs text-left">
            <thead className="bg-slate-950/80 text-slate-400 uppercase tracking-wider text-[10px] border-b border-slate-800">
              <tr>
                <th className="px-5 py-4">Sender</th>
                <th className="px-4 py-4">Phone</th>
                <th className="px-4 py-4">Message / Query</th>
                <th className="px-4 py-4">Date</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filtered.map((item) => (
                <tr key={item._id || item.id} className="hover:bg-slate-800/40 transition">
                  <td className="px-5 py-3 font-semibold text-white">{item.email}</td>
                  <td className="px-4 py-3 font-mono text-slate-300">{item.phone}</td>
                  <td className="px-4 py-3 max-w-sm">
                    <p className="text-slate-300 line-clamp-2 leading-relaxed">{item.message}</p>
                    {item.response && item.response !== "No response yet" && (
                      <span className="text-[10px] text-orange-400 block mt-1">
                        ↳ Replied: {item.response}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-slate-500">
                    {item.date ? new Date(item.date).toLocaleDateString() : "-"}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                        item.isResolved
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                      }`}
                    >
                      {item.isResolved ? "Resolved" : "Pending"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => handleDeleteInquiry(item.id || item._id)}
                      className="p-2 rounded-lg bg-slate-800 hover:bg-rose-500/20 text-rose-400 border border-slate-700 hover:border-rose-500/30 transition"
                      title="Delete inquiry"
                    >
                      <FaTrash size={12} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
