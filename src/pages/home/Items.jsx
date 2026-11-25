import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import PCard from "../../components/ProductCard";
import Footer from "../../components/Footer";
import { FaSliders, FaRotateRight } from "react-icons/fa6";
import { FaSearch, FaFilter } from "react-icons/fa";

export default function Items() {
  const [items, setItems] = useState([]);
  const [state, setState] = useState("loading");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    let isMounted = true;
    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/api/product`)
      .then((res) => {
        if (isMounted) {
          setItems(Array.isArray(res.data) ? res.data : []);
          setState("success");
        }
      })
      .catch((err) => {
        console.error(err);
        toast.error(err?.response?.data?.error || "Error loading equipment list");
        if (isMounted) setState("error");
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Filter and sort items
  const filteredItems = useMemo(() => {
    let result = [...items];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (it) =>
          it.name?.toLowerCase().includes(q) ||
          it.description?.toLowerCase().includes(q) ||
          it.category?.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (selectedCategory !== "all") {
      result = result.filter(
        (it) => it.category?.toLowerCase() === selectedCategory
      );
    }

    // Stock availability filter
    if (inStockOnly) {
      result = result.filter((it) => it.availability !== false);
    }

    // Sorting
    if (sortBy === "price-low") {
      result.sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
    } else if (sortBy === "price-high") {
      result.sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
    } else if (sortBy === "name-asc") {
      result.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    }

    return result;
  }, [items, searchQuery, selectedCategory, inStockOnly, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setInStockOnly(false);
    setSortBy("default");
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col justify-between">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Page Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400 mb-2">
            <FaSliders /> Inventory & Rates
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Equipment Rental Catalog
          </h1>
          <p className="text-sm text-slate-400 mt-2 max-w-2xl leading-relaxed">
            Explore our line array speaker arrays, high-power subwoofers, intelligent beam lighting fixtures, and staging accessories available for rent across Sri Lanka.
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 mb-8 shadow-xl backdrop-blur-md space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
              <input
                type="text"
                placeholder="Search equipment by name, model or specs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 focus:border-orange-500 focus:outline-none text-sm text-white placeholder-slate-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Category Select Pills */}
            <div className="md:col-span-4 flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
              {["all", "audio", "light"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold capitalize transition shrink-0 ${
                    selectedCategory === cat
                      ? "bg-orange-500 text-white shadow-md shadow-orange-500/20"
                      : "bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700/80"
                  }`}
                >
                  {cat === "all" ? "All Equipment" : `${cat} Systems`}
                </button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <div className="md:col-span-3 flex items-center justify-end gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full py-2.5 px-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300 focus:outline-none focus:border-orange-500"
              >
                <option value="default">Sort by: Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </div>
          </div>

          {/* Sub-toolbar: Availability and Active Count */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/80 text-xs text-slate-400">
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="rounded bg-slate-950 border-slate-700 text-orange-500 focus:ring-0 focus:ring-offset-0 w-4 h-4 cursor-pointer"
                />
                <span className="text-slate-300">Show Available Only</span>
              </label>

              {(searchQuery || selectedCategory !== "all" || inStockOnly || sortBy !== "default") && (
                <button
                  onClick={handleResetFilters}
                  className="flex items-center gap-1 text-orange-400 hover:text-orange-300 font-medium"
                >
                  <FaRotateRight className="text-[10px]" /> Reset filters
                </button>
              )}
            </div>

            <div>
              <span>Showing </span>
              <strong className="text-white">{filteredItems.length}</strong>
              <span> equipment items</span>
            </div>
          </div>
        </div>

        {/* Content State */}
        {state === "loading" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div
                key={i}
                className="bg-slate-900/60 rounded-2xl h-80 animate-pulse border border-slate-800"
              />
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-20 bg-slate-900/40 rounded-3xl border border-slate-800 p-8 max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-slate-800/80 flex items-center justify-center mx-auto mb-4 text-2xl text-slate-500">
              <FaFilter />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">No equipment matches found</h3>
            <p className="text-xs text-slate-400 mb-6">
              Try adjusting your search keywords, clearing filters, or switching category tabs.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold shadow-lg shadow-orange-500/20 transition"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <PCard key={item.key || item._id} item={item} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
