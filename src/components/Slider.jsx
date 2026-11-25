import React, { useEffect, useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import axios from "axios";
import PCard from "./ProductCard";
import { Link } from "react-router-dom";
import { FaFire } from "react-icons/fa";

export default function Slider() {
  const [state, setState] = useState("loading");
  const [items, setItems] = useState([]);

  useEffect(() => {
    let isMounted = true;
    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/api/product/featured`)
      .then((res) => {
        if (isMounted) {
          setItems(Array.isArray(res.data) ? res.data : []);
          setState("success");
        }
      })
      .catch((err) => {
        console.warn("Featured products fetch failed:", err?.message);
        if (isMounted) setState("error");
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const responsive = {
    superLargeDesktop: { breakpoint: { max: 4000, min: 1280 }, items: 4 },
    desktop: { breakpoint: { max: 1280, min: 1024 }, items: 3 },
    tablet: { breakpoint: { max: 1024, min: 640 }, items: 2 },
    mobile: { breakpoint: { max: 640, min: 0 }, items: 1 },
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400 mb-1">
            <FaFire className="text-sm" /> Handpicked Touring Gear
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Featured Audio & Lighting Systems
          </h2>
        </div>
        <Link
          to="/items"
          className="text-sm font-semibold text-orange-400 hover:text-orange-300 flex items-center gap-1 group self-start sm:self-auto"
        >
          <span>View all inventory</span>
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </div>

      {state === "loading" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="bg-slate-900/60 rounded-2xl h-80 animate-pulse border border-slate-800"
            />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-12 bg-slate-900/50 rounded-2xl border border-slate-800 text-slate-400">
          <p>No featured products available at the moment.</p>
        </div>
      ) : (
        <Carousel
          responsive={responsive}
          autoPlay={true}
          autoPlaySpeed={3500}
          infinite={true}
          showDots={false}
          arrows={true}
          itemClass="px-3"
          className="py-2"
        >
          {items.map((item) => (
            <PCard key={item.key || item._id} item={item} />
          ))}
        </Carousel>
      )}
    </section>
  );
}
