import React, { useEffect, useState } from "react";
import axios from "axios";
import PCard from "./ProductCard";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";

export default function HomePageItems() {
  const [state, setState] = useState("loading");
  const [items, setItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    let isMounted = true;
    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/api/product/getHomeproducts`)
      .then((res) => {
        if (isMounted) {
          setItems(Array.isArray(res.data) ? res.data : []);
          setState("success");
        }
      })
      .catch((err) => {
        console.warn("Home products fetch failed:", err?.message);
        if (isMounted) setState("error");
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredItems = items.filter((item) => {
    if (activeCategory === "all") return true;
    return item.category?.toLowerCase() === activeCategory;
  });

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header and Filter Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 mb-1">
            <FaStar className="text-sm" /> Latest Additions
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Popular Event Equipment
          </h2>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 bg-slate-900/80 p-1.5 rounded-xl border border-slate-800 self-start">
          {["all", "audio", "light"].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold capitalize transition ${
                activeCategory === cat
                  ? "bg-orange-500 text-white shadow-md shadow-orange-500/20"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {cat === "all" ? "All Gear" : `${cat} Systems`}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Content */}
      {state === "loading" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="bg-slate-900/60 rounded-2xl h-80 animate-pulse border border-slate-800"
            />
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="text-center py-16 bg-slate-900/50 rounded-2xl border border-slate-800 text-slate-400">
          <p className="text-base mb-2">No equipment listed in this category yet.</p>
          <Link
            to="/items"
            className="text-sm font-semibold text-orange-400 hover:underline"
          >
            Browse entire catalog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.slice(0, 8).map((item) => (
            <PCard key={item._id || item.key} item={item} />
          ))}
        </div>
      )}

      {/* Bottom CTA to catalog */}
      <div className="mt-12 text-center">
        <Link
          to="/items"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm border border-slate-700/80 hover:border-orange-500/40 shadow-lg transition duration-200"
        >
          <span>Explore All Equipment & Packages</span>
          <span className="text-orange-400">→</span>
        </Link>
      </div>
    </section>
  );
}
