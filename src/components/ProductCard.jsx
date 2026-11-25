import React from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaEye, FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import { addToCart } from "../Utils/Cart";
import toast from "react-hot-toast";

export default function ProductCard({ item }) {
  if (!item) return null;

  const imageSrc =
    Array.isArray(item.image) && item.image.length > 0
      ? item.image[0]
      : typeof item.image === "string"
      ? item.image
      : "/home.jpg";

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(item.key, 1);
    toast.success(`"${item.name}" added to cart!`);
  };

  const isAudio = item.category?.toLowerCase() === "audio";

  return (
    <div className="group relative bg-slate-900/90 rounded-2xl border border-slate-800 hover:border-orange-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/10 flex flex-col justify-between overflow-hidden">
      {/* Top Media Area */}
      <div className="relative w-full h-48 bg-slate-950/60 p-4 flex items-center justify-center overflow-hidden">
        {/* Category Badge */}
        <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5">
          <span
            className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border shadow-sm ${
              isAudio
                ? "bg-sky-500/10 text-sky-400 border-sky-500/30"
                : "bg-amber-500/10 text-amber-400 border-amber-500/30"
            }`}
          >
            {item.category || "Audio"}
          </span>
        </div>

        {/* Stock Status Badge */}
        <div className="absolute top-3 right-3 z-10">
          {item.availability !== false ? (
            <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
              <FaCheckCircle className="text-[10px]" /> In Stock
            </span>
          ) : (
            <span className="flex items-center gap-1 text-[11px] font-semibold text-rose-400 bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 rounded-full">
              <FaTimesCircle className="text-[10px]" /> Reserved
            </span>
          )}
        </div>

        {/* Product Image */}
        <img
          src={imageSrc}
          alt={item.name}
          className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = "/home.jpg";
          }}
        />

        {/* Quick View Hover Overlay */}
        <Link
          to={`/product/${item.key}`}
          className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2"
          aria-label={`View details for ${item.name}`}
        >
          <span className="bg-slate-900/90 text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-slate-700 flex items-center gap-1.5 shadow-lg">
            <FaEye /> View Specs
          </span>
        </Link>
      </div>

      {/* Content Area */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <Link to={`/product/${item.key}`} className="block">
            <h3 className="text-base font-semibold text-white group-hover:text-orange-400 transition-colors line-clamp-1 mb-1">
              {item.name}
            </h3>
          </Link>

          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-3">
            {item.description || "High-performance professional event gear."}
          </p>

          {item.dimensions && (
            <div className="text-[11px] text-slate-500 mb-2">
              <span className="text-slate-400">Dimensions:</span> {item.dimensions}
            </div>
          )}
        </div>

        {/* Pricing & CTA */}
        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2 mt-auto">
          <div>
            <span className="text-[10px] text-slate-400 block uppercase font-medium">Daily Rental</span>
            <div className="text-base font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">
              LKR {Number(item.price || 0).toLocaleString()}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleQuickAdd}
              className="p-2 rounded-xl bg-orange-500/10 hover:bg-orange-500 text-orange-400 hover:text-white border border-orange-500/30 hover:border-orange-500 transition-all duration-200 active:scale-95"
              title="Add to booking cart"
              aria-label="Add to cart"
            >
              <FaShoppingCart size={14} />
            </button>

            <Link
              to={`/product/${item.key}`}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-medium border border-slate-700 transition"
            >
              Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
