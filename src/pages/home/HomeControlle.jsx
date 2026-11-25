import React from "react";
import { Link } from "react-router-dom";
import {
  FaSliders,
  FaShieldHalved,
} from "react-icons/fa6";
import {
  FaBolt,
  FaHeadphones,
  FaCalendarCheck,
  FaArrowRight,
  FaStar,
} from "react-icons/fa";
import Slider from "../../components/Slider";
import Batches from "../../components/Batches";
import HomePageItems from "../../components/HomePageItems";
import Footer from "../../components/Footer";

export default function HomeControlle() {
  return (
    <div className="bg-[#0b0f19] text-slate-100 min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28">
        {/* Ambient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-orange-600/20 via-amber-500/15 to-transparent blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute -top-10 right-10 w-[300px] h-[300px] bg-sky-600/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs font-semibold text-orange-400 mb-6 shadow-lg shadow-black/50">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            <span>Concert Sound & Stage Lighting Rental in Sri Lanka</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.15] mb-6">
            Engineering Powerful Sound &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-400 to-rose-500">
              Immersive Lighting
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            From high-output line array sound systems and deep-punch subwoofers to intelligent moving head lights and live audio consoles. We deliver flawless acoustic excellence for your weddings, concerts, corporate galas, and festivals.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              to="/items"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white font-bold text-base shadow-xl shadow-orange-600/30 hover:shadow-orange-500/50 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <FaSliders />
              <span>Browse Equipment Catalog</span>
            </Link>

            <Link
              to="/booking"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-base border border-slate-700/80 hover:border-orange-500/40 shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <FaCalendarCheck className="text-orange-400" />
              <span>Check Rental Rates & Quote</span>
            </Link>
          </div>

          {/* Metrics Counter Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6 border-t border-slate-800/80">
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/60">
              <div className="text-2xl sm:text-3xl font-extrabold text-white">500+</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider font-medium mt-1">
                Events Powered
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/60">
              <div className="text-2xl sm:text-3xl font-extrabold text-white">100%</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider font-medium mt-1">
                On-Time Deployment
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/60">
              <div className="text-2xl sm:text-3xl font-extrabold text-orange-400">50kW+</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider font-medium mt-1">
                Concert Acoustic Power
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/60">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">24/7</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider font-medium mt-1">
                Sound Engineer Support
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Showcase Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Audio */}
          <Link
            to="/items"
            className="group relative rounded-3xl overflow-hidden border border-slate-800 hover:border-orange-500/50 bg-slate-900/60 p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10 min-h-[220px]"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform">
                <FaHeadphones />
              </div>
              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-orange-400 transition-colors">
                Pro Audio Systems
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Line arrays, horn-loaded subs, stage monitors, wireless mic systems, and digital DSP mixers.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-orange-400">
              <span>View Audio Systems</span>
              <FaArrowRight className="text-[10px] group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 2: Lighting */}
          <Link
            to="/items"
            className="group relative rounded-3xl overflow-hidden border border-slate-800 hover:border-amber-500/50 bg-slate-900/60 p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/10 min-h-[220px]"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform">
                <FaBolt />
              </div>
              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-amber-400 transition-colors">
                Intelligent Stage Lighting
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Beam moving heads, wash par lights, strobe lasers, smoke/haze machines, and DMX controllers.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-amber-400">
              <span>View Lighting Gear</span>
              <FaArrowRight className="text-[10px] group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 3: Live Gallery & Production */}
          <Link
            to="/gallery"
            className="group relative rounded-3xl overflow-hidden border border-slate-800 hover:border-sky-500/50 bg-slate-900/60 p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-sky-500/10 min-h-[220px]"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform">
                <FaStar />
              </div>
              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-sky-400 transition-colors">
                Event Production Gallery
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Explore real setups from recent outdoor music festivals, indoor corporate conferences, and private weddings.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-sky-400">
              <span>Explore Gallery</span>
              <FaArrowRight className="text-[10px] group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </div>

      {/* Featured Touring Gear Slider */}
      <Slider />

      {/* Service Highlights / Batches */}
      <Batches />

      {/* New / Popular Equipment Grid */}
      <HomePageItems />

      {/* 3-Step Rental Process */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
            Effortless Booking
          </span>
          <h2 className="text-3xl font-bold text-white mt-2">
            How Renting With KV Audio Works
          </h2>
          <p className="text-sm text-slate-400 mt-2">
            Simple, reliable, and transparent rental process designed for event planners, DJs, and musicians.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="bg-slate-900/80 rounded-2xl p-6 border border-slate-800 relative">
            <div className="w-10 h-10 rounded-xl bg-orange-500 text-white font-bold flex items-center justify-center mb-4">
              01
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Select Your Gear</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Explore our line arrays, subwoofers, moving heads, or customized bundles. Add desired quantities to your cart.
            </p>
          </div>

          <div className="bg-slate-900/80 rounded-2xl p-6 border border-slate-800 relative">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 font-bold flex items-center justify-center mb-4">
              02
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Pick Event Dates</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Choose your rental start and return dates. Enjoy instant multi-day discounts and transparent price breakdowns.
            </p>
          </div>

          <div className="bg-slate-900/80 rounded-2xl p-6 border border-slate-800 relative">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white font-bold flex items-center justify-center mb-4">
              03
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Delivery & Pro Setup</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Our certified sound technicians deliver, rig, tune, and test the equipment on-site so your event runs seamlessly.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-3xl bg-gradient-to-r from-orange-600 via-amber-600 to-rose-600 p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-200">
              Need Expert Advice?
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mt-1 mb-3">
              Planning a Major Concert or Wedding?
            </h2>
            <p className="text-sm text-orange-100 leading-relaxed">
              Talk directly with our lead acoustic engineers to receive custom equipment recommendations and package pricing tailored for your venue acoustics.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              to="/contact"
              className="px-6 py-3.5 rounded-xl bg-slate-950 hover:bg-slate-900 text-white font-bold text-sm shadow-xl transition"
            >
              Contact Sound Engineers
            </Link>
            <a
              href="https://wa.me/94724455678"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3.5 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-bold text-sm transition text-center"
            >
              WhatsApp Us Now
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
