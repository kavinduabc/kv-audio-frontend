import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import Footer from "./Footer";
import { FaLocationDot, FaCalendarDays } from "react-icons/fa6";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaBoxOpen,
  FaArrowLeft,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaChevronDown,
  FaChevronUp,
  FaEdit,
  FaSignOutAlt,
} from "react-icons/fa";

export default function UserProfile() {
  const { email: paramEmail } = useParams();
  const { user: authUser, token, updateUser, logout } = useAuth();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  const targetEmail = paramEmail || authUser?.email;

  useEffect(() => {
    const currentToken = token || localStorage.getItem("token");
    if (!currentToken) {
      navigate("/login");
      return;
    }

    if (!targetEmail) {
      if (authUser) {
        setUser(authUser);
        setLoading(false);
      }
      return;
    }

    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/api/users/${targetEmail}`, {
        headers: { Authorization: `Bearer ${currentToken}` },
      })
      .then((res) => {
        setUser(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.warn("UserProfile fetch error, fallback to session user:", err);
        if (authUser) {
          setUser(authUser);
        } else {
          setError(err.response?.data?.error || "Failed to load user profile");
        }
        setLoading(false);
      });
  }, [targetEmail, token, authUser, navigate]);

  // Fetch orders
  useEffect(() => {
    const currentToken = token || localStorage.getItem("token");
    if (!currentToken) return;

    setOrdersLoading(true);
    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/api/orders`, {
        headers: { Authorization: `Bearer ${currentToken}` },
      })
      .then((res) => {
        const data = Array.isArray(res.data) ? res.data : [];
        data.sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));
        setOrders(data);
      })
      .catch((e) => {
        console.warn("Orders fetch error:", e?.message);
      })
      .finally(() => {
        setOrdersLoading(false);
      });
  }, [user, token]);

  function resolveProfilePicture(pic) {
    if (!pic) return null;
    if (typeof pic === "string" && pic.startsWith("http")) return pic;
    return `${import.meta.env.VITE_BACKEND_URL}/uploads/${pic}`;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b0f19] flex flex-col justify-between">
        <div className="max-w-5xl mx-auto px-4 py-16 w-full animate-pulse space-y-6">
          <div className="h-32 bg-slate-900 rounded-3xl" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="h-64 bg-slate-900 rounded-3xl" />
            <div className="lg:col-span-2 h-96 bg-slate-900 rounded-3xl" />
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error && !user) {
    return (
      <div className="min-h-screen bg-[#0b0f19] flex flex-col justify-between">
        <div className="max-w-md mx-auto my-auto p-8 bg-slate-900 rounded-3xl border border-slate-800 text-center">
          <h2 className="text-xl font-bold text-white mb-2">Error Loading Profile</h2>
          <p className="text-xs text-rose-400 mb-6">{error}</p>
          <button
            onClick={() => navigate("/login")}
            className="px-6 py-2.5 rounded-xl bg-orange-500 text-white font-semibold text-xs"
          >
            Go to Login
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col justify-between">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full space-y-8">
        {/* Profile Header Banner */}
        <div className="relative bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md flex flex-col sm:flex-row items-center sm:items-start gap-6">
          {/* Avatar */}
          <div className="relative">
            {user?.profilePicture ? (
              <img
                src={resolveProfilePicture(user.profilePicture)}
                alt="Profile"
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-2 border-orange-500/50 shadow-xl"
              />
            ) : (
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-orange-600 to-amber-500 text-white font-black text-3xl flex items-center justify-center border-2 border-orange-400/40 shadow-xl">
                {user?.firstname ? user.firstname[0].toUpperCase() : "U"}
              </div>
            )}
          </div>

          {/* User Info */}
          <div className="flex-1 text-center sm:text-left space-y-2">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                {user?.firstname || "User"} {user?.lastname || ""}
              </h1>
              <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-0.5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/30">
                {user?.role || "Customer"}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <FaEnvelope className="text-orange-400" /> {user?.email}
              </span>
              {user?.phoneNumber && (
                <span className="flex items-center gap-1.5">
                  <FaPhone className="text-emerald-400" /> {user.phoneNumber}
                </span>
              )}
            </div>
          </div>

          {/* Edit Profile CTA */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setEditOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 transition"
            >
              <FaEdit className="text-orange-400" />
              <span>Edit Details</span>
            </button>
          </div>
        </div>

        {/* 2 Columns: Details & Order History */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact & Account Info */}
          <div className="lg:col-span-4 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-6">
            <h2 className="text-base font-bold text-white pb-3 border-b border-slate-800">
              Account Overview
            </h2>

            <div className="space-y-4 text-xs">
              <div>
                <span className="text-slate-500 block uppercase font-medium">Delivery Address</span>
                <p className="text-slate-200 mt-1 font-semibold leading-relaxed">
                  {user?.address || "No address provided yet."}
                </p>
              </div>

              <div>
                <span className="text-slate-500 block uppercase font-medium">Account ID</span>
                <p className="text-slate-400 font-mono mt-1">
                  {user?._id ? user._id.substring(0, 12) + "..." : "Active Client"}
                </p>
              </div>

              <div>
                <span className="text-slate-500 block uppercase font-medium">Total Bookings</span>
                <p className="text-slate-200 font-bold mt-1 text-base text-orange-400">
                  {orders.length} Event Reservations
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex gap-2">
              <button
                onClick={() => {
                  logout();
                  navigate("/");
                  toast.success("Signed out");
                }}
                className="w-full py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white text-xs font-semibold border border-rose-500/20 transition flex items-center justify-center gap-2"
              >
                <FaSignOutAlt />
                <span>Log Out</span>
              </button>
            </div>
          </div>

          {/* Right: Order History */}
          <div className="lg:col-span-8 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <FaBoxOpen className="text-orange-400" />
                <span>Booking History</span>
              </h2>
              <span className="text-xs text-slate-400">{orders.length} Record(s)</span>
            </div>

            {ordersLoading ? (
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <div key={i} className="h-28 bg-slate-950/60 rounded-2xl animate-pulse border border-slate-800" />
                ))}
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center py-12 text-slate-500 space-y-3">
                <FaCalendarDays className="text-3xl mx-auto opacity-30" />
                <p className="text-sm">You haven't requested any equipment bookings yet.</p>
                <Link
                  to="/items"
                  className="inline-block px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold"
                >
                  Browse Equipment & Rent
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <OrderHistoryCard key={order.orderId || order._id} order={order} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Edit Profile Modal */}
      {editOpen && (
        <EditModal
          user={user}
          onClose={() => setEditOpen(false)}
          onSaved={(updated) => {
            setUser(updated);
            updateUser(updated);
          }}
        />
      )}

      <Footer />
    </div>
  );
}

// Order History Item Card
function OrderHistoryCard({ order }) {
  const [open, setOpen] = useState(false);

  const status = (order.status || "pending").toLowerCase();

  const getStatusBadge = () => {
    if (status === "approved") {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
          <FaCheckCircle className="text-[10px]" /> Approved
        </span>
      );
    }
    if (status === "rejected") {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-400 bg-rose-500/10 border border-rose-500/20 px-2.5 py-0.5 rounded-full">
          <FaTimesCircle className="text-[10px]" /> Rejected
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded-full">
        <FaClock className="text-[10px]" /> Pending Review
      </span>
    );
  };

  return (
    <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-4 sm:p-5 hover:border-slate-700 transition space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-mono font-bold text-orange-400 block">
            ID: {order.orderId}
          </span>
          <span className="text-[11px] text-slate-500">
            Placed on: {new Date(order.orderDate).toLocaleDateString()}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {getStatusBadge()}
          <span className="text-base font-extrabold text-white">
            LKR {Number(order.totalPrice || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </span>
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs border border-slate-700 transition"
            title="Toggle details"
          >
            {open ? <FaChevronUp /> : <FaChevronDown />}
          </button>
        </div>
      </div>

      {/* Expandable item details */}
      {open && (
        <div className="pt-3 border-t border-slate-800 space-y-3 text-xs animate-in fade-in duration-150">
          <div className="flex flex-wrap items-center justify-between text-slate-400 bg-slate-900/60 p-2.5 rounded-xl">
            <span>
              <strong>Duration:</strong> {order.days} Day(s)
            </span>
            <span>
              <strong>Dates:</strong> {new Date(order.startingDate).toLocaleDateString()} →{" "}
              {new Date(order.endingDate).toLocaleDateString()}
            </span>
          </div>

          <div className="space-y-2">
            <span className="text-slate-400 font-semibold block">Reserved Equipment:</span>
            {order.orderedItems?.map((it, idx) => {
              const product = it.product || {};
              const pImg = product.image
                ? Array.isArray(product.image)
                  ? product.image[0]
                  : product.image
                : "/home.jpg";

              return (
                <div
                  key={idx}
                  className="flex items-center justify-between bg-slate-900/80 p-2.5 rounded-xl border border-slate-800/80"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={pImg}
                      alt={product.name || "Item"}
                      className="w-10 h-10 object-contain rounded bg-slate-950 p-1"
                      onError={(e) => {
                        e.target.src = "/home.jpg";
                      }}
                    />
                    <div>
                      <div className="font-semibold text-white">{product.name || "Equipment"}</div>
                      <div className="text-[11px] text-slate-400">Qty: {it.quantity}</div>
                    </div>
                  </div>
                  <div className="font-bold text-orange-400">
                    LKR {Number(product.price || 0).toLocaleString()}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// Edit Modal
function EditModal({ user, onClose, onSaved }) {
  const [firstName, setFirstName] = useState(user?.firstname || "");
  const [lastName, setLastName] = useState(user?.lastname || "");
  const [address, setAddress] = useState(user?.address || "");
  const [phone, setPhone] = useState(user?.phoneNumber || "");
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);

    try {
      const token = localStorage.getItem("token");
      const form = new FormData();
      form.append("firstname", firstName);
      form.append("lastname", lastName);
      form.append("address", address);
      form.append("phoneNumber", phone);
      if (file) form.append("profilePicture", file);

      const targetEmail = user?.email;
      const res = await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/users/${targetEmail}`,
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success("Profile updated successfully!");
      if (onSaved) onSaved(res.data.user || { ...user, firstname: firstName, lastname: lastName, address, phoneNumber: phone });
      onClose();
    } catch (e) {
      console.error("Profile update failed:", e);
      toast.error(e.response?.data?.error || "Update failed.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative">
        <h3 className="text-xl font-bold text-white mb-1">Edit Profile Details</h3>
        <p className="text-xs text-slate-400 mb-6">
          Update your contact information for equipment deliveries and booking verification.
        </p>

        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">First Name</label>
              <input
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-orange-500"
                required
              />
            </div>
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Last Name</label>
              <input
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-orange-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Delivery Address</label>
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-orange-500"
              required
            />
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Phone Number</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-orange-500"
              required
            />
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Update Profile Picture</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full p-2 bg-slate-950 border border-slate-700 rounded-xl text-slate-400 file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:bg-slate-800 file:text-white"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold transition disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
