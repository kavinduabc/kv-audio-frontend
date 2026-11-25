import React from "react";

export default function ADashCard({ icon, title, value, subtitle, color = "orange" }) {
  const colorMap = {
    orange: "from-orange-500/20 to-orange-500/5 text-orange-400 border-orange-500/30",
    blue: "from-sky-500/20 to-sky-500/5 text-sky-400 border-sky-500/30",
    emerald: "from-emerald-500/20 to-emerald-500/5 text-emerald-400 border-emerald-500/30",
    purple: "from-purple-500/20 to-purple-500/5 text-purple-400 border-purple-500/30",
  };

  const selectedTheme = colorMap[color] || colorMap.orange;

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition shadow-xl relative overflow-hidden flex items-center justify-between">
      <div className="space-y-1">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
          {title}
        </span>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          {value}
        </h3>
        {subtitle && (
          <p className="text-[11px] text-slate-500 font-medium">{subtitle}</p>
        )}
      </div>

      <div
        className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${selectedTheme} border flex items-center justify-center text-xl shrink-0 shadow-lg`}
      >
        {icon}
      </div>
    </div>
  );
}
