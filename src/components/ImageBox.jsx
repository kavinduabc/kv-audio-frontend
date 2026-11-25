import React from "react";
import { FaCalendarAlt, FaExpand } from "react-icons/fa";

export default function ImageBox({ galery, onSelect }) {
  if (!galery) return null;

  return (
    <div
      onClick={() => onSelect && onSelect(galery)}
      className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-orange-500/50 shadow-lg hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300 cursor-pointer"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
        <img
          src={galery.image}
          alt={galery.functionName || "KV Audio Event"}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = "/home.jpg";
          }}
        />

        {/* Hover zoom indicator */}
        <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
          <span className="p-3 rounded-full bg-slate-900/90 text-orange-400 border border-orange-500/40 shadow-xl">
            <FaExpand size={14} />
          </span>
        </div>

        {/* Date badge */}
        {galery.date && (
          <div className="absolute top-3 right-3 z-10">
            <span className="flex items-center gap-1 text-[10px] font-semibold text-slate-300 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-slate-700/60 shadow">
              <FaCalendarAlt className="text-orange-400 text-[9px]" />
              {new Date(galery.date).toLocaleDateString()}
            </span>
          </div>
        )}
      </div>

      {/* Info strip */}
      <div className="p-4 bg-slate-900/90">
        <h3 className="text-sm font-bold text-white group-hover:text-orange-400 transition truncate">
          {galery.functionName || "Stage Production Setup"}
        </h3>
        {galery.discription && (
          <p className="text-xs text-slate-400 line-clamp-2 mt-1 leading-relaxed">
            {galery.discription}
          </p>
        )}
      </div>
    </div>
  );
}
