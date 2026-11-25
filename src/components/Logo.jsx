import React from "react";
import { Link } from "react-router-dom";
import { IoMusicalNotes } from "react-icons/io5";

export default function Logo({ size = "normal" }) {
  const isLarge = size === "large";

  return (
    <Link to="/" className="flex items-center gap-2.5 group select-none">
      <div className="relative flex items-center justify-center">
        {/* Equalizer Icon Badge */}
        <div className={`rounded-xl bg-gradient-to-tr from-orange-600 via-amber-500 to-rose-600 flex items-center justify-center text-white shadow-lg shadow-orange-500/20 group-hover:shadow-orange-500/40 transition-all duration-300 ${isLarge ? "w-11 h-11" : "w-9 h-9"}`}>
          <div className="flex items-end gap-[2px] h-4">
            <span className="w-1 bg-white rounded-full wave-bar h-2"></span>
            <span className="w-1 bg-white rounded-full wave-bar h-4"></span>
            <span className="w-1 bg-white rounded-full wave-bar h-3"></span>
            <span className="w-1 bg-white rounded-full wave-bar h-5"></span>
          </div>
        </div>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center tracking-tight leading-none">
          <span className={`font-extrabold text-white tracking-wide ${isLarge ? "text-2xl" : "text-xl"}`}>
            KV<span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">AUDIO</span>
          </span>
        </div>
        <span className="text-[10px] tracking-widest text-slate-400 font-semibold uppercase">
          Sound & Stage Lighting
        </span>
      </div>
    </Link>
  );
}
