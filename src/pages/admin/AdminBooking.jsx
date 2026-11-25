import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { FaCalendarDays } from "react-icons/fa6";
import { FaCheckCircle, FaTimesCircle, FaClock, FaFilter, FaSearch, FaTimes } from "react-icons/fa";
import toast from "react-hot-toast";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeOrder, setActiveOrder] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/orders/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = Array.isArray(res.data) ? res.data : [];
      data.sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));
      setOrders(data);
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast.error("Failed to load orders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleOrderStatusChange = (orderId, newStatus) => {
    const token = localStorage.getItem("token");
    axios
      .put(
        `${import.meta.env.VITE_BACKEND_URL}/api/orders/status/${orderId}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then(() => {
        toast.success(`Order ${orderId} marked as ${newStatus}`);
        setActiveOrder(null);
        fetchOrders();
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to update order status.");
      });
  };

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchSearch =
        !search.trim() ||
        o.orderId?.toLowerCase().includes(search.toLowerCase()) ||
        o.email?.toLowerCase().includes(search.toLowerCase());

      const matchStatus =
        statusFilter === "all" ||
        o.status?.toLowerCase() === statusFilter.toLowerCase();

      return matchSearch && matchStatus;
    });
  }, [orders, search, statusFilter]);

  const getStatusPill = (status) => {
    const s = (status || "").toLowerCase();
    if (s === "approved") {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
          <FaCheckCircle className="text-[9px]" /> Approved
        </span>
      );
    }
    if (s === "rejected") {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-400 bg-rose-500/10 border border-rose-500/20 px-2.5 py-0.5 rounded-full">
          <FaTimesCircle className="text-[9px]" /> Rejected
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded-full">
        <FaClock className="text-[9px]" /> Pending
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
            Booking Engine
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Event Reservations & Orders
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Total {orders.length} reservations recorded
          </p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg">
        <div className="relative w-full sm:w-80">
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs" />
          <input
            type="text"
            placeholder="Search by order ID or client email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-700/80 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {["all", "pending", "approved", "rejected"].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition ${
                statusFilter === st
                  ? "bg-orange-500 text-white"
                  : "bg-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="h-64 bg-slate-900/40 rounded-3xl animate-pulse border border-slate-800 flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="text-center py-16 bg-slate-900/50 rounded-3xl border border-slate-800 text-slate-400 space-y-2">
          <FaCalendarDays className="text-3xl mx-auto opacity-30" />
          <p className="text-sm">No reservations found matching this query.</p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-slate-900/90 border border-slate-800 rounded-3xl shadow-xl">
          <table className="w-full table-auto text-xs text-left">
            <thead className="bg-slate-950/80 text-slate-400 uppercase tracking-wider text-[10px] border-b border-slate-800">
              <tr>
                <th className="px-5 py-4">Order ID</th>
                <th className="px-4 py-4">Client Email</th>
                <th className="px-4 py-4">Duration</th>
                <th className="px-4 py-4">Event Window</th>
                <th className="px-4 py-4">Total (LKR)</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4">Placed Date</th>
                <th className="px-4 py-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredOrders.map((order) => (
                <tr
                  key={order._id || order.orderId}
                  className="hover:bg-slate-800/40 transition cursor-pointer"
                  onClick={() => setActiveOrder(order)}
                >
                  <td className="px-5 py-3 font-mono font-bold text-orange-400">
                    {order.orderId}
                  </td>
                  <td className="px-4 py-3 font-semibold text-white">{order.email}</td>
                  <td className="px-4 py-3 text-slate-300">
                    {order.days} Day{order.days > 1 ? "s" : ""}
                  </td>
                  <td className="px-4 py-3 text-slate-400">
                    {new Date(order.startingDate).toLocaleDateString()} →{" "}
                    {new Date(order.endingDate).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3 font-bold text-white">
                    LKR {Number(order.totalPrice || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </td>
                  <td className="px-4 py-3">{getStatusPill(order.status)}</td>
                  <td className="px-4 py-3 text-slate-500">
                    {new Date(order.orderDate).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveOrder(order);
                      }}
                      className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700"
                    >
                      Manage
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Order Details & Status Modal */}
      {activeOrder && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setActiveOrder(null)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <span className="text-xs font-mono font-bold text-orange-400 block">
                  ORDER: {activeOrder.orderId}
                </span>
                <p className="text-xs text-slate-400 mt-0.5">
                  Client: <strong className="text-white">{activeOrder.email}</strong>
                </p>
              </div>
              <button
                onClick={() => setActiveOrder(null)}
                className="w-8 h-8 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center"
              >
                <FaTimes />
              </button>
            </div>

            {/* Schedule & Price Info */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <div>
                <span className="text-slate-500 block">Rental Dates</span>
                <span className="font-semibold text-white">
                  {new Date(activeOrder.startingDate).toLocaleDateString()} to{" "}
                  {new Date(activeOrder.endingDate).toLocaleDateString()}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">Duration</span>
                <span className="font-semibold text-white">{activeOrder.days} Day(s)</span>
              </div>
              <div>
                <span className="text-slate-500 block">Total Quotation</span>
                <span className="font-bold text-orange-400 text-sm">
                  LKR {Number(activeOrder.totalPrice || 0).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Reserved Items List */}
            <div className="space-y-2 text-xs">
              <span className="text-slate-400 font-bold block uppercase tracking-wider text-[10px]">
                Equipment Manifest
              </span>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {activeOrder.orderedItems?.map((it, idx) => {
                  const product = it.product || {};
                  const pImg = product.image
                    ? Array.isArray(product.image)
                      ? product.image[0]
                      : product.image
                    : "/home.jpg";

                  return (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-950/70 border border-slate-800"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={pImg}
                          alt={product.name || "item"}
                          className="w-10 h-10 object-contain rounded bg-slate-900 p-1 border border-slate-800"
                          onError={(e) => {
                            e.target.src = "/home.jpg";
                          }}
                        />
                        <div>
                          <div className="font-semibold text-white">{product.name || "Equipment Item"}</div>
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

            {/* Action Buttons to Change Status */}
            <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs">
                <span className="text-slate-400">Current Status: </span>
                {getStatusPill(activeOrder.status)}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOrderStatusChange(activeOrder.orderId, "approved")}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow transition"
                >
                  Approve Order
                </button>
                <button
                  onClick={() => handleOrderStatusChange(activeOrder.orderId, "rejected")}
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow transition"
                >
                  Reject Order
                </button>
                <button
                  onClick={() => handleOrderStatusChange(activeOrder.orderId, "pending")}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs border border-slate-700 transition"
                >
                  Set Pending
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
