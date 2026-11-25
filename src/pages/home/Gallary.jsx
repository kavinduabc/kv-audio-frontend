import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import ImageBox from "../../components/ImageBox";
import Footer from "../../components/Footer";
import { FaImages, FaTimes, FaCalendarAlt, FaCalendarCheck } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Gallery() {
  const [images, setImages] = useState([]);
  const [state, setState] = useState("loading");
  const [activeModalItem, setActiveModalItem] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const token = localStorage.getItem("token");

    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/api/addImage`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })
      .then((res) => {
        if (isMounted) {
          setImages(Array.isArray(res.data) ? res.data : []);
          setState("success");
        }
      })
      .catch((err) => {
        console.error("Gallery fetch error:", err);
        if (isMounted) {
          toast.error(err?.response?.data?.error || "Error fetching gallery images");
          setState("error");
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col justify-between">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400 mb-2">
            <FaImages /> Live Stage Setups
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Event Production & Audio Gallery
          </h1>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Take a visual tour behind the scenes of our recent concert line array installations, intelligent moving head beam setups, DJ festival rigs, and wedding sound systems across Sri Lanka.
          </p>
        </div>

        {/* Loading Spinner */}
        {state === "loading" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div
                key={n}
                className="bg-slate-900/60 rounded-2xl aspect-[4/3] animate-pulse border border-slate-800"
              />
            ))}
          </div>
        )}

        {/* Empty state */}
        {state === "success" && images.length === 0 && (
          <div className="text-center py-20 bg-slate-900/40 rounded-3xl border border-slate-800 max-w-md mx-auto">
            <FaImages className="text-4xl text-slate-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white mb-1">No Gallery Photos Yet</h3>
            <p className="text-xs text-slate-400">
              Check back soon for photos of our newest concert and festival productions.
            </p>
          </div>
        )}

        {/* Image Grid */}
        {state === "success" && images.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {images.map((item) => (
              <ImageBox
                key={item._id || item.id}
                galery={item}
                onSelect={(selected) => setActiveModalItem(selected)}
              />
            ))}
          </div>
        )}

        {/* Bottom Banner */}
        <div className="mt-16 text-center bg-slate-900/80 border border-slate-800 rounded-3xl p-8 max-w-3xl mx-auto shadow-xl">
          <h3 className="text-xl font-bold text-white mb-2">
            Need a Spectacular Stage Rig for Your Upcoming Event?
          </h3>
          <p className="text-xs text-slate-400 mb-6 max-w-xl mx-auto leading-relaxed">
            Our lighting designers and live sound engineers customize setups based on venue size, audience capacity, and musical genre.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/items"
              className="px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-xs transition"
            >
              Browse Equipment Catalog
            </Link>
            <Link
              to="/contact"
              className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition"
            >
              Schedule Venue Consultation
            </Link>
          </div>
        </div>
      </main>

      {/* Lightbox Modal */}
      {activeModalItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setActiveModalItem(null)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveModalItem(null)}
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-slate-950/80 text-white hover:text-orange-400 border border-slate-700 flex items-center justify-center transition"
            >
              <FaTimes />
            </button>

            {/* Modal Image */}
            <div className="relative aspect-video w-full bg-black flex items-center justify-center">
              <img
                src={activeModalItem.image}
                alt={activeModalItem.functionName}
                className="max-h-[70vh] w-full object-contain"
                onError={(e) => {
                  e.target.src = "/home.jpg";
                }}
              />
            </div>

            {/* Modal Body */}
            <div className="p-6">
              <div className="flex items-center justify-between gap-4 mb-2">
                <h3 className="text-xl font-bold text-white">
                  {activeModalItem.functionName || "Stage Event"}
                </h3>
                {activeModalItem.date && (
                  <span className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-950 px-3 py-1 rounded-full border border-slate-800">
                    <FaCalendarAlt className="text-orange-400" />
                    {new Date(activeModalItem.date).toLocaleDateString()}
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {activeModalItem.discription ||
                  "Professional sound reinforcement and lighting deployment by the KV Audio production crew."}
              </p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
