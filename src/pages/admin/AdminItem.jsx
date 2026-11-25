import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { FaPlus, FaPen, FaTrash, FaBoxesStacked, FaRotateRight } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import toast from "react-hot-toast";

export default function AItems() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState("all");

  const navigate = useNavigate();
  const backendurl = import.meta.env.VITE_BACKEND_URL;

  const fetchItems = () => {
    const token = localStorage.getItem("token");
    setLoading(true);
    axios
      .get(`${backendurl}/api/product`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setItems(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to load equipment catalog.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleDelete = (key, name) => {
    if (window.confirm(`Are you sure you want to delete "${name || key}" from inventory?`)) {
      const token = localStorage.getItem("token");
      axios
        .delete(`${backendurl}/api/product/${key}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then(() => {
          toast.success("Equipment item removed successfully.");
          setItems((prev) => prev.filter((it) => it.key !== key));
        })
        .catch((err) => {
          console.error(err);
          toast.error("Failed to delete item.");
        });
    }
  };

  const filteredItems = useMemo(() => {
    return items.filter((it) => {
      const matchesSearch =
        !search.trim() ||
        it.name?.toLowerCase().includes(search.toLowerCase()) ||
        it.key?.toLowerCase().includes(search.toLowerCase()) ||
        it.category?.toLowerCase().includes(search.toLowerCase());

      const matchesCat =
        selectedCat === "all" || it.category?.toLowerCase() === selectedCat;

      return matchesSearch && matchesCat;
    });
  }, [items, search, selectedCat]);

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
            Catalog Management
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Equipment Inventory
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Total {items.length} units listed in database
          </p>
        </div>

        <Link
          to="/admin/items/add"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white text-xs font-bold shadow-lg shadow-orange-600/20 transition self-start sm:self-auto"
        >
          <FaPlus size={11} />
          <span>Add New Equipment</span>
        </Link>
      </div>

      {/* Toolbar: Search and Category filter */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg">
        <div className="relative w-full sm:w-80">
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs" />
          <input
            type="text"
            placeholder="Search by key, name, or model..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-700/80 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          {["all", "audio", "light"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition ${
                selectedCat === cat
                  ? "bg-orange-500 text-white"
                  : "bg-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
          <button
            onClick={fetchItems}
            className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
            title="Reload items"
          >
            <FaRotateRight size={12} />
          </button>
        </div>
      </div>

      {/* Table view */}
      {loading ? (
        <div className="h-64 bg-slate-900/40 rounded-3xl animate-pulse border border-slate-800 flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="text-center py-16 bg-slate-900/50 rounded-3xl border border-slate-800 text-slate-400 space-y-3">
          <FaBoxesStacked className="text-3xl mx-auto opacity-30" />
          <p className="text-sm">No equipment items found matching your filter.</p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-slate-900/90 border border-slate-800 rounded-3xl shadow-xl">
          <table className="w-full table-auto text-xs text-left">
            <thead className="bg-slate-950/80 text-slate-400 uppercase tracking-wider text-[10px] border-b border-slate-800">
              <tr>
                <th className="px-5 py-4">Item</th>
                <th className="px-4 py-4">Product Key</th>
                <th className="px-4 py-4">Category</th>
                <th className="px-4 py-4">Daily Rate</th>
                <th className="px-4 py-4">Dimensions</th>
                <th className="px-4 py-4">Stock Status</th>
                <th className="px-4 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredItems.map((product) => {
                const img = Array.isArray(product.image) && product.image.length > 0
                  ? product.image[0]
                  : typeof product.image === "string"
                  ? product.image
                  : "/home.jpg";

                return (
                  <tr key={product.key} className="hover:bg-slate-800/40 transition">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={img}
                          alt={product.name}
                          className="w-10 h-10 object-contain rounded-lg bg-slate-950 p-1 border border-slate-800 shrink-0"
                          onError={(e) => {
                            e.target.src = "/home.jpg";
                          }}
                        />
                        <div className="font-bold text-white max-w-xs truncate">
                          {product.name}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-orange-400 font-semibold">
                      {product.key}
                    </td>
                    <td className="px-4 py-3 capitalize">
                      <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                        {product.category || "Audio"}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-bold text-white">
                      LKR {Number(product.price || 0).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-slate-400">
                      {product.dimensions || "-"}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          product.availability !== false
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                            : "bg-rose-500/10 text-rose-400 border border-rose-500/30"
                        }`}
                      >
                        {product.availability !== false ? "Available" : "Unavailable"}
                      </span>
                      <p className="mt-1 text-[10px] text-slate-400">
                        Units: {product.inventoryQuantity ?? "Not set"}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => navigate(`/admin/items/eddit`, { state: product })}
                          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-400 border border-slate-700 transition"
                          title="Edit Equipment"
                        >
                          <FaPen size={12} />
                        </button>
                        <button
                          onClick={() => handleDelete(product.key, product.name)}
                          className="p-2 rounded-lg bg-slate-800 hover:bg-rose-500/20 text-rose-400 border border-slate-700 hover:border-rose-500/40 transition"
                          title="Delete Equipment"
                        >
                          <FaTrash size={12} />
                        </button>
                      </div>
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
