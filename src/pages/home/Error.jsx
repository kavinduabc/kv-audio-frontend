import React from "react";
import { Link } from "react-router-dom";
import { FaSliders, FaHouse, FaVolumeXmark } from "react-icons/fa6";
import Footer from "../../components/Footer";

export default function Error() {
  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col justify-between">
      <main className="max-w-md mx-auto my-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-slate-900 border border-slate-800 text-orange-400 flex items-center justify-center text-3xl mx-auto shadow-2xl">
          <FaVolumeXmark />
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-orange-400">
            Error 404 • Channel Muted
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">
            Page Not Found
          </h1>
          <p className="text-xs text-slate-400 mt-3 leading-relaxed">
            The event stage, gear specification, or page you were looking for doesn't exist or has moved frequency.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold transition shadow-lg shadow-orange-500/20"
          >
            <FaHouse /> Back to Home
          </Link>
          <Link
            to="/items"
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition"
          >
            <FaSliders /> Browse Equipment
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
