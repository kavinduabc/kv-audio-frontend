import React, { useEffect, useState } from "react";
import axios from "axios";
import { addToCart, removeFromCart } from "../Utils/Cart";
import { FaTrash, FaPlus, FaMinus } from "react-icons/fa6";
import { Link } from "react-router-dom";

export default function BookingItem({ productKey, quantity, refresh }) {
  const [item, setItem] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let isMounted = true;
    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/api/product/${productKey}`)
      .then((res) => {
        if (isMounted) {
          setItem(res.data);
          setStatus("success");
        }
      })
      .catch((err) => {
        console.error("Failed to load booking item:", err);
        if (isMounted) {
          setStatus("error");
          removeFromCart(productKey);
          refresh();
        }
      });

    return () => {
      isMounted = false;
    };
  }, [productKey]);

  if (status === "loading") {
    return (
      <div className="w-full p-4 bg-slate-900/60 rounded-2xl border border-slate-800 animate-pulse flex items-center gap-4">
        <div className="w-20 h-20 bg-slate-800 rounded-xl" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-slate-800 rounded w-1/3" />
          <div className="h-3 bg-slate-800 rounded w-1/4" />
        </div>
      </div>
    );
  }

  if (!item) return null;

  const imgSrc =
    Array.isArray(item.image) && item.image.length > 0
      ? item.image[0]
      : typeof item.image === "string"
      ? item.image
      : "/home.jpg";

  const itemTotal = Number(item.price || 0) * quantity;

  return (
    <div className="w-full p-4 sm:p-5 bg-slate-900/80 rounded-2xl border border-slate-800 hover:border-slate-700 transition flex flex-col sm:flex-row items-center gap-4">
      {/* Product Image */}
      <Link
        to={`/product/${productKey}`}
        className="w-20 h-20 sm:w-24 sm:h-24 bg-slate-950 rounded-xl p-2 border border-slate-800 shrink-0 flex items-center justify-center overflow-hidden"
      >
        <img
          src={imgSrc}
          alt={item.name}
          className="w-full h-full object-contain hover:scale-105 transition-transform"
          onError={(e) => {
            e.target.src = "/home.jpg";
          }}
        />
      </Link>

      {/* Item Details */}
      <div className="flex-1 text-center sm:text-left min-w-0">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20">
            {item.category || "Audio"}
          </span>
          {item.dimensions && (
            <span className="text-[11px] text-slate-500 truncate">
              {item.dimensions}
            </span>
          )}
        </div>

        <Link
          to={`/product/${productKey}`}
          className="text-base font-bold text-white hover:text-orange-400 transition truncate block"
        >
          {item.name}
        </Link>

        <p className="text-xs text-slate-400 mt-1">
          Daily Rate: <span className="text-slate-200 font-semibold">LKR {Number(item.price || 0).toLocaleString()}</span>
        </p>
      </div>

      {/* Quantity Stepper & Price & Delete */}
      <div className="flex items-center gap-4 sm:gap-6 justify-between w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-800">
        {/* Stepper */}
        <div className="flex items-center border border-slate-700 bg-slate-950 rounded-xl overflow-hidden">
          <button
            type="button"
            onClick={() => {
              if (quantity === 1) {
                removeFromCart(productKey);
                refresh();
              } else {
                addToCart(productKey, -1);
                refresh();
              }
            }}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 transition"
            title="Decrease quantity"
          >
            <FaMinus size={10} />
          </button>

          <span className="px-3 text-sm font-bold text-white">
            {quantity}
          </span>

          <button
            type="button"
            onClick={() => {
              addToCart(productKey, 1);
              refresh();
            }}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 transition"
            title="Increase quantity"
          >
            <FaPlus size={10} />
          </button>
        </div>

        {/* Subtotal */}
        <div className="text-right min-w-[90px]">
          <span className="text-[10px] text-slate-500 block">Subtotal/day</span>
          <span className="text-sm font-bold text-orange-400">
            LKR {itemTotal.toLocaleString()}
          </span>
        </div>

        {/* Trash button */}
        <button
          onClick={() => {
            removeFromCart(productKey);
            refresh();
          }}
          className="p-2 rounded-xl text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition"
          title="Remove from cart"
        >
          <FaTrash size={14} />
        </button>
      </div>
    </div>
  );
}
