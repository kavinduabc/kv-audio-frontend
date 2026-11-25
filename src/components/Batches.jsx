import React from "react";
import { FaTruckFast, FaPercent, FaHeadset, FaSliders } from "react-icons/fa6";

export default function Batches() {
  const features = [
    {
      icon: <FaSliders className="text-2xl text-orange-400" />,
      title: "Concert-Grade Equipment",
      desc: "Top tier line arrays, subwoofers, moving heads & digital mixing consoles calibrated for perfection.",
      badge: "Industry Standard",
    },
    {
      icon: <FaPercent className="text-2xl text-amber-400" />,
      title: "Multi-Day Discounts",
      desc: "Exclusive discounted rates for multi-day rentals, weekly festivals, and combined audio-light bundles.",
      badge: "Save up to 25%",
    },
    {
      icon: <FaTruckFast className="text-2xl text-sky-400" />,
      title: "Islandwide Delivery & Setup",
      desc: "Prompt logistics, safe transport, and professional stage setup available across Sri Lanka.",
      badge: "Safe Logistics",
    },
    {
      icon: <FaHeadset className="text-2xl text-emerald-400" />,
      title: "24/7 Sound Engineer Support",
      desc: "Experienced acoustic engineers on standby to troubleshoot and optimize venue acoustics in real time.",
      badge: "365 Days Help",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((item, index) => (
          <div
            key={index}
            className="group relative bg-slate-900/70 hover:bg-slate-900 rounded-2xl p-6 border border-slate-800/90 hover:border-slate-700 transition-all duration-300 hover:shadow-xl hover:shadow-black/40 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-slate-800/90 border border-slate-700/80 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-full border border-slate-700/60">
                  {item.badge}
                </span>
              </div>
              <h3 className="text-base font-semibold text-white mb-2 group-hover:text-orange-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800/50 flex items-center text-[11px] text-orange-400 font-medium">
              <span>Learn more</span>
              <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
