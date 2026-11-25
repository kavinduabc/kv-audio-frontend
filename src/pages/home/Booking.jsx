import React, { useEffect, useState } from "react";
import { formatDate, loadCart, clearCart } from "../../Utils/Cart";
import BookingItem from "../../components/BookingItem";
import axios from "axios";
import toast from "react-hot-toast";
import Footer from "../../components/Footer";
import { Link, useNavigate } from "react-router-dom";
import {
  FaCalendarDays,
  FaShieldHalved,
  FaTruckFast,
  FaCircleCheck,
} from "react-icons/fa6";
import { FaTrash, FaArrowRight, FaHeadset } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";

export default function BookingPage() {
  const [cart, setCart] = useState(loadCart());
  const { isLoggedIn, user } = useAuth();
  const navigate = useNavigate();

  const today = formatDate(new Date());
  const tomorrow = formatDate(new Date(Date.now() + 24 * 60 * 60 * 1000));

  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(tomorrow);
  const [total, setTotal] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  function reloadCart() {
    setCart(loadCart());
    calculateTotal();
  }

  function getDayCount(start, end) {
    const startTime = new Date(start).getTime();
    const endTime = new Date(end).getTime();
    const diff = (endTime - startTime) / (1000 * 60 * 60 * 24);
    return diff > 0 ? Math.ceil(diff) : 1;
  }

  function calculateTotal() {
    const cartInfo = loadCart();
    if (!cartInfo.orderedItems || cartInfo.orderedItems.length === 0) {
      setTotal(0);
      return;
    }

    const dayCount = getDayCount(startDate, endDate);
    cartInfo.startingDate = startDate;
    cartInfo.endingDate = endDate;
    cartInfo.days = dayCount;

    axios
      .post(`${import.meta.env.VITE_BACKEND_URL}/api/orders/quotetion`, cartInfo)
      .then((res) => {
        setTotal(Number(res.data.total || 0));
      })
      .catch((err) => {
        console.error("Quotation calculation error:", err);
      });
  }

  useEffect(() => {
    calculateTotal();
  }, [startDate, endDate, cart.orderedItems?.length]);

  function handleBookingCreation() {
    if (!isLoggedIn) {
      toast.error("Please sign in to confirm your booking request.");
      navigate("/login");
      return;
    }

    const cartInfo = loadCart();
    if (!cartInfo.orderedItems || cartInfo.orderedItems.length === 0) {
      toast.error("Your booking cart is empty.");
      return;
    }

    const dayCount = getDayCount(startDate, endDate);
    cartInfo.startingDate = startDate;
    cartInfo.endingDate = endDate;
    cartInfo.days = dayCount;

    const token = localStorage.getItem("token");
    setIsSubmitting(true);

    axios
      .post(`${import.meta.env.VITE_BACKEND_URL}/api/orders`, cartInfo, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        toast.success("Booking request submitted successfully!");
        clearCart();
        setCart(loadCart());
        setBookingSuccess(true);
      })
      .catch((err) => {
        console.error("Booking submission error:", err);
        const message =
          err.response?.data?.message ||
          err.response?.data?.error ||
          "Failed to submit booking request.";
        toast.error(message);
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  }

  const hasItems = cart.orderedItems && cart.orderedItems.length > 0;
  const duration = getDayCount(startDate, endDate);

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col justify-between">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Page Title */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400 mb-2">
            <FaCalendarDays /> Event Sound & Light Reservation
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Review Your Booking Request
          </h1>
          <p className="text-sm text-slate-400 mt-2 max-w-2xl leading-relaxed">
            Verify your equipment choices, specify event dates, and receive an instant quotation. Our technical crew will confirm gear availability and setup logistics.
          </p>
        </div>

        {bookingSuccess ? (
          <div className="max-w-2xl mx-auto my-12 bg-slate-900/90 border border-emerald-500/30 rounded-3xl p-8 sm:p-12 text-center shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-6 text-3xl">
              <FaCircleCheck />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
              Booking Request Submitted!
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed mb-8">
              Thank you! Our sound and lighting engineering team has received your order and date requirements. You can track this order under your profile.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/userprofile"
                className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm transition"
              >
                View in My Profile & Orders
              </Link>
              <Link
                to="/items"
                className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm border border-slate-700 transition"
              >
                Browse More Equipment
              </Link>
            </div>
          </div>
        ) : !hasItems ? (
          <div className="max-w-lg mx-auto my-16 bg-slate-900/60 border border-slate-800 rounded-3xl p-10 text-center shadow-xl">
            <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center mx-auto mb-4 text-2xl text-slate-500">
              🛒
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Your Cart is Currently Empty</h3>
            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              Explore our wide inventory of concert line arrays, subwoofers, moving heads, and mixing desks to build your event setup.
            </p>
            <Link
              to="/items"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white font-semibold text-sm shadow-lg shadow-orange-600/30 transition"
            >
              <span>Explore Equipment Catalog</span>
              <FaArrowRight size={12} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Cart Equipment List */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs text-slate-400">
                <span>Selected Equipment ({cart.orderedItems.length})</span>
                <button
                  onClick={() => {
                    if (window.confirm("Are you sure you want to clear your cart?")) {
                      clearCart();
                      reloadCart();
                    }
                  }}
                  className="text-rose-400 hover:underline flex items-center gap-1"
                >
                  <FaTrash size={10} /> Clear all
                </button>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                {cart.orderedItems.map((item) => (
                  <BookingItem
                    key={item.key}
                    productKey={item.key}
                    quantity={item.quantity}
                    refresh={reloadCart}
                  />
                ))}
              </div>

              <div className="pt-4">
                <Link
                  to="/items"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-400 hover:text-orange-300"
                >
                  <span>+ Add more gear to this booking</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Sticky Date & Quotation Summary */}
            <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 backdrop-blur-md shadow-2xl space-y-6 sticky top-28">
              <h2 className="text-lg font-bold text-white pb-3 border-b border-slate-800">
                Rental Duration & Rates
              </h2>

              {/* Date pickers */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Rental Start Date
                    </label>
                    <input
                      type="date"
                      min={today}
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full py-2 px-3 bg-slate-950 border border-slate-700 rounded-xl text-xs font-medium text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Rental End Date
                    </label>
                    <input
                      type="date"
                      min={startDate || today}
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full py-2 px-3 bg-slate-950 border border-slate-700 rounded-xl text-xs font-medium text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs bg-slate-950/70 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400">Total Duration:</span>
                  <span className="font-bold text-orange-400 bg-orange-500/10 border border-orange-500/30 px-2.5 py-0.5 rounded-full">
                    {duration} Day{duration > 1 ? "s" : ""}
                  </span>
                </div>
              </div>

              {/* Price Calculation Summary */}
              <div className="border-t border-slate-800 pt-4 space-y-2.5 text-xs text-slate-400">
                <div className="flex justify-between">
                  <span>Equipment Base Total:</span>
                  <span className="text-slate-200">
                    LKR {(total / Math.max(1, duration)).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Rental Multiplier:</span>
                  <span className="text-slate-200">× {duration} Day(s)</span>
                </div>
                <div className="flex justify-between">
                  <span>Standard Cables & Tuning:</span>
                  <span className="text-emerald-400 font-medium">Included Free</span>
                </div>

                <div className="border-t border-slate-800 pt-3 flex justify-between items-baseline">
                  <span className="text-sm font-bold text-white">Estimated Quote:</span>
                  <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">
                    LKR {Number(total || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              {/* Confirm Booking CTA */}
              <div>
                {isLoggedIn ? (
                  <button
                    onClick={handleBookingCreation}
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white font-bold text-sm shadow-xl shadow-orange-600/30 transition-all transform hover:-translate-y-0.5 disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Submit Booking Request</span>
                        <FaArrowRight size={12} />
                      </>
                    )}
                  </button>
                ) : (
                  <div className="space-y-3">
                    <button
                      onClick={() => navigate("/login")}
                      className="w-full py-3.5 px-6 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-lg shadow-orange-500/25 transition"
                    >
                      Sign In to Submit Booking
                    </button>
                    <p className="text-[11px] text-center text-slate-400">
                      An account is required to generate order references and track status.
                    </p>
                  </div>
                )}
              </div>

              {/* Guarantees */}
              <div className="pt-4 border-t border-slate-800/80 space-y-2 text-[11px] text-slate-400">
                <div className="flex items-center gap-2">
                  <FaShieldHalved className="text-orange-400 shrink-0" />
                  <span>Free cancellation up to 48 hours prior to event</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaTruckFast className="text-sky-400 shrink-0" />
                  <span>On-site transport & staging crew available</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaHeadset className="text-emerald-400 shrink-0" />
                  <span>Live sound engineer telephone support during show</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
