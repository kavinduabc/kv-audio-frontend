import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import ImageSlider from "../../components/ImageSlider";
import { addToCart } from "../../Utils/Cart";
import toast from "react-hot-toast";
import Footer from "../../components/Footer";
import {
  FaArrowLeft,
  FaWhatsapp,
  FaShieldHalved,
  FaTruckFast,
  FaWrench,
} from "react-icons/fa6";
import { FaShoppingCart, FaCheckCircle, FaTimesCircle } from "react-icons/fa";

export default function ProductOverView() {
  const { key } = useParams();
  const navigate = useNavigate();

  const [loadingStatus, setLoadingStatus] = useState("loading");
  const [product, setProduct] = useState({});
  const [quantity, setQuantity] = useState(1);
  const [days, setDays] = useState(1);

  useEffect(() => {
    let isMounted = true;
    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/api/product/${key}`)
      .then((res) => {
        if (isMounted) {
          setProduct(res.data);
          setLoadingStatus("loaded");
        }
      })
      .catch((err) => {
        console.error("Product overview fetch error:", err);
        if (isMounted) setLoadingStatus("error");
      });

    return () => {
      isMounted = false;
    };
  }, [key]);

  const handleAddToCart = () => {
    addToCart(product.key, quantity);
    toast.success(`Added ${quantity} x "${product.name}" to your booking cart!`);
  };

  const handleBookNow = () => {
    addToCart(product.key, quantity);
    toast.success(`Proceeding to checkout with "${product.name}"`);
    navigate("/booking");
  };

  if (loadingStatus === "loading") {
    return (
      <div className="min-h-screen bg-[#0b0f19] flex flex-col justify-between">
        <div className="max-w-7xl mx-auto px-4 py-20 w-full animate-pulse">
          <div className="h-6 bg-slate-800 rounded w-48 mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="h-96 bg-slate-900 rounded-3xl" />
            <div className="space-y-4">
              <div className="h-10 bg-slate-800 rounded w-3/4" />
              <div className="h-6 bg-slate-800 rounded w-1/4" />
              <div className="h-24 bg-slate-900 rounded" />
              <div className="h-12 bg-slate-800 rounded w-1/2" />
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (loadingStatus === "error" || !product) {
    return (
      <div className="min-h-screen bg-[#0b0f19] flex flex-col justify-between text-center">
        <div className="max-w-md mx-auto my-auto p-8 bg-slate-900/80 rounded-3xl border border-slate-800">
          <h2 className="text-2xl font-bold text-white mb-2">Equipment Not Found</h2>
          <p className="text-sm text-slate-400 mb-6">
            The equipment model you requested could not be loaded or may have been unlisted.
          </p>
          <Link
            to="/items"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold"
          >
            <FaArrowLeft /> Back to Equipment Catalog
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const estimatedTotal = Number(product.price || 0) * quantity * days;

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col justify-between">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-8 overflow-x-auto pb-1">
          <Link to="/" className="hover:text-white transition">Home</Link>
          <span>/</span>
          <Link to="/items" className="hover:text-white transition">Equipment</Link>
          <span>/</span>
          <span className="capitalize text-slate-400">{product.category || "Audio"}</span>
          <span>/</span>
          <span className="text-orange-400 font-semibold truncate max-w-xs">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Media Gallery */}
          <div className="lg:col-span-6">
            <ImageSlider images={product.image} />
          </div>

          {/* Right Column: Details & Rental Controls */}
          <div className="lg:col-span-6 bg-slate-900/80 border border-slate-800/90 rounded-3xl p-6 sm:p-8 backdrop-blur-md space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/30">
                  {product.category || "Audio"}
                </span>

                {product.availability !== false ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-0.5 rounded-full">
                    <FaCheckCircle className="text-[10px]" /> Available for Booking
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-400 bg-rose-500/10 border border-rose-500/20 px-3 py-0.5 rounded-full">
                    <FaTimesCircle className="text-[10px]" /> Currently Booked
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {product.name}
              </h1>

              {/* Price display */}
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">
                  LKR {Number(product.price || 0).toLocaleString()}
                </span>
                <span className="text-xs text-slate-400 font-medium">/ 24h event rental</span>
              </div>
            </div>

            {/* Description */}
            <div className="border-t border-slate-800 pt-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                Equipment Overview
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {product.description ||
                  "Professional-grade audio/lighting equipment rigorously maintained and tested for optimal acoustic and visual performance."}
              </p>
            </div>

            {/* Technical Specifications */}
            <div className="border-t border-slate-800 pt-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
                Specifications & Dimensions
              </h3>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block">Dimensions</span>
                  <span className="font-semibold text-slate-200">
                    {product.dimensions || "Standard Tour Chassis"}
                  </span>
                </div>
                <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block">Product Code</span>
                  <span className="font-semibold text-slate-200">{product.key || "-"}</span>
                </div>
              </div>
            </div>

            {/* Rental Configurator: Days & Quantity */}
            <div className="border-t border-slate-800 pt-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Quantity Needed
                  </label>
                  <div className="flex items-center border border-slate-700 bg-slate-950 rounded-xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800 transition"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-full text-center bg-transparent text-sm font-bold text-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800 transition"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Estimated Days
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={days}
                    onChange={(e) => setDays(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full py-2 px-3 bg-slate-950 border border-slate-700 rounded-xl text-sm font-bold text-white focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              {/* Estimate Preview */}
              <div className="p-3.5 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-between">
                <div>
                  <span className="text-xs text-orange-300 block font-medium">
                    Estimated Quote ({quantity} item{quantity > 1 ? "s" : ""} × {days} day{days > 1 ? "s" : ""})
                  </span>
                  <span className="text-lg font-black text-orange-400">
                    LKR {estimatedTotal.toLocaleString()}
                  </span>
                </div>
                <span className="text-[10px] text-orange-300/80 bg-orange-500/20 px-2 py-1 rounded-md">
                  Tax & cables included
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleAddToCart}
                className="flex-1 py-3.5 px-6 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 hover:border-orange-500/40 transition flex items-center justify-center gap-2"
              >
                <FaShoppingCart />
                <span>Add to Cart</span>
              </button>

              <button
                onClick={handleBookNow}
                className="flex-1 py-3.5 px-6 rounded-xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white font-bold text-sm shadow-xl shadow-orange-600/30 transition flex items-center justify-center gap-2"
              >
                <span>Book This Gear Now</span>
              </button>
            </div>

            {/* Direct WhatsApp Consultation */}
            <div className="pt-2">
              <a
                href={`https://wa.me/94724455678?text=Hello%20KV%20Audio,%20I%20am%20inquiring%20about%20renting%20"${encodeURIComponent(
                  product.name
                )}"%20(Code:%20${product.key})`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 font-semibold text-xs transition flex items-center justify-center gap-2"
              >
                <FaWhatsapp className="text-sm" />
                <span>Inquire via WhatsApp with Sound Engineer</span>
              </a>
            </div>

            {/* Guarantees Strip */}
            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-800/80 text-[11px] text-slate-400">
              <div className="flex flex-col items-center text-center gap-1">
                <FaShieldHalved className="text-orange-400 text-sm" />
                <span>100% Tested Rig</span>
              </div>
              <div className="flex flex-col items-center text-center gap-1">
                <FaTruckFast className="text-sky-400 text-sm" />
                <span>Prompt Delivery</span>
              </div>
              <div className="flex flex-col items-center text-center gap-1">
                <FaWrench className="text-emerald-400 text-sm" />
                <span>Cables & Clamps</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
