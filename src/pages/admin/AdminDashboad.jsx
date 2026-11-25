import React, { useEffect, useState } from "react";
import {
  FaBoxesStacked,
  FaUsers,
} from "react-icons/fa6";
import {
  FaCalendarCheck,
  FaComments,
  FaPlus,
  FaArrowRight,
} from "react-icons/fa";
import ADashCard from "../../components/ADashCard";
import ForecastPanel from "../../components/admin/ForecastPanel";
import { Line, Bar } from "react-chartjs-2";
import axios from "axios";
import {
  Chart as ChartJS,
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

ChartJS.register(
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend
);

export default function AdminDashboard() {
  const [customerCount, setCustomerCount] = useState(0);
  const [orderCount, setOrderCount] = useState(0);
  const [productCount, setProductCount] = useState(0);
  const [monthlyOrders, setMonthlyOrders] = useState({ labels: [], datasets: [] });
  const [inquiryCount, setInquiryCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    // Fetch customer count
    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/api/users/customerCount`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setCustomerCount(res.data.customerCount || 0);
      })
      .catch((err) => {
        console.warn("Customer count error:", err);
      });

    // Fetch order counts
    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/api/orders/orderCount`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const orders = res.data.monthlyOrders || [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
        setMonthlyOrders({
          labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
          datasets: [
            {
              label: "Bookings",
              data: orders,
              borderColor: "#f97316",
              backgroundColor: "rgba(249, 115, 22, 0.15)",
              tension: 0.35,
              fill: true,
              pointBackgroundColor: "#f97316",
              pointBorderColor: "#fff",
              pointRadius: 4,
            },
          ],
        });
        setOrderCount(res.data.totalOrders || 0);
      })
      .catch((err) => {
        console.warn("Order count error:", err);
      });

    // Fetch product count
    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/api/product/productCount`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setProductCount(res.data.totalProducts || 0);
      })
      .catch((err) => {
        console.warn("Product count error:", err);
      });

    // Fetch inquiries count
    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/api/inquiry`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setInquiryCount(Array.isArray(res.data) ? res.data.length : 0);
      })
      .catch((err) => {
        console.warn("Inquiries error:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: "#94a3b8",
          font: { size: 11 },
        },
      },
      tooltip: {
        backgroundColor: "#0f172a",
        titleColor: "#f8fafc",
        bodyColor: "#94a3b8",
        borderColor: "#334155",
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        grid: { color: "rgba(51, 65, 85, 0.3)" },
        ticks: { color: "#64748b", font: { size: 10 } },
      },
      y: {
        grid: { color: "rgba(51, 65, 85, 0.3)" },
        ticks: { color: "#64748b", font: { size: 10 } },
      },
    },
  };

  const categoryBarData = {
    labels: ["Line Arrays", "Subwoofers", "Moving Lights", "Audio Mixers", "Stage Mics"],
    datasets: [
      {
        label: "Inventory Units",
        data: [18, 12, 24, 8, 16],
        backgroundColor: "rgba(56, 189, 248, 0.75)",
        borderRadius: 8,
      },
    ],
  };

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
            Console Metrics
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            KV Audio Operations Dashboard
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/admin/items/add"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold shadow-lg shadow-orange-500/20 transition"
          >
            <FaPlus size={11} />
            <span>Add New Equipment</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <ADashCard
          icon={<FaCalendarCheck />}
          title="Total Bookings"
          value={orderCount}
          subtitle="Event rental reservations"
          color="orange"
        />
        <ADashCard
          icon={<FaBoxesStacked />}
          title="Equipment Items"
          value={productCount}
          subtitle="Live catalog models"
          color="blue"
        />
        <ADashCard
          icon={<FaUsers />}
          title="Customer Accounts"
          value={customerCount}
          subtitle="Registered clients"
          color="emerald"
        />
        <ADashCard
          icon={<FaComments />}
          title="Inquiries / Reviews"
          value={inquiryCount}
          subtitle="Client feedback"
          color="purple"
        />
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Line Chart */}
        <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white">Rental Orders Velocity</h2>
              <p className="text-xs text-slate-400">Monthly booking trend across calendar year</p>
            </div>
          </div>
          <div className="h-64 sm:h-72 w-full pt-2">
            <Line data={monthlyOrders} options={chartOptions} />
          </div>
        </div>

        {/* Bar Chart */}
        <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white">Gear Distribution</h2>
              <p className="text-xs text-slate-400">Inventory allocation by equipment category</p>
            </div>
          </div>
          <div className="h-64 sm:h-72 w-full pt-2">
            <Bar data={categoryBarData} options={chartOptions} />
          </div>
        </div>
      </div>

      <ForecastPanel />

      {/* Quick Action Shortcuts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Link
          to="/admin/booking"
          className="bg-slate-900/70 border border-slate-800 hover:border-orange-500/40 rounded-2xl p-5 transition flex items-center justify-between group"
        >
          <div>
            <h3 className="text-sm font-bold text-white group-hover:text-orange-400 transition">
              Process Pending Bookings
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Approve or update status on event requests</p>
          </div>
          <FaArrowRight className="text-slate-500 group-hover:text-orange-400 group-hover:translate-x-1 transition-all" />
        </Link>

        <Link
          to="/admin/items"
          className="bg-slate-900/70 border border-slate-800 hover:border-sky-500/40 rounded-2xl p-5 transition flex items-center justify-between group"
        >
          <div>
            <h3 className="text-sm font-bold text-white group-hover:text-sky-400 transition">
              Manage Equipment Catalog
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Edit specifications, rental prices, and stock</p>
          </div>
          <FaArrowRight className="text-slate-500 group-hover:text-sky-400 group-hover:translate-x-1 transition-all" />
        </Link>

        <Link
          to="/admin/inquiry"
          className="bg-slate-900/70 border border-slate-800 hover:border-purple-500/40 rounded-2xl p-5 transition flex items-center justify-between group"
        >
          <div>
            <h3 className="text-sm font-bold text-white group-hover:text-purple-400 transition">
              Customer Inquiries
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Reply to client questions and feedback</p>
          </div>
          <FaArrowRight className="text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
        </Link>
      </div>
    </div>
  );
}
