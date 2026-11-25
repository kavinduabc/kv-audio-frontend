import React, { useEffect, useState } from "react";
import {
  FaChartPie,
  FaCalendarCheck,
  FaBoxesStacked,
  FaUsers,
  FaImages,
  FaComments,
  FaStore,
  FaShieldHalved,
} from "react-icons/fa6";
import { FaBars, FaTimes, FaSignOutAlt } from "react-icons/fa";
import { Link, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import AItems from "./AdminItem";
import AddProduct from "./AddProduct";
import UpdateItems from "./UpdateItemPage";
import Logo from "../../components/Logo";
import AdminUser from "./AdminUser";
import AdminOrdersPage from "./AdminBooking";
import AdminAddImage from "./AdminAddImage";
import AdminDashboard from "./AdminDashboad";
import AdminInquiries from "./AdminInquiries";
import { useAuth } from "../../context/AuthContext";
import axios from "axios";

export default function Admin() {
  const { user, token, isAdmin, logout } = useAuth();
  const [userValidated, setUserValidated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const currentToken = token || localStorage.getItem("token");
    if (!currentToken) {
      navigate("/login");
      return;
    }

    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/api/users/`, {
        headers: { Authorization: `Bearer ${currentToken}` },
      })
      .then((res) => {
        if (res.data.role === "admin") {
          setUserValidated(true);
        } else {
          navigate("/");
        }
      })
      .catch((err) => {
        console.error("Admin validation error:", err);
        // If auth user state already shows admin, allow
        if (isAdmin) {
          setUserValidated(true);
        } else {
          navigate("/");
        }
      });
  }, [token, isAdmin, navigate]);

  const navItems = [
    { to: "/admin/dashboard", icon: <FaChartPie />, text: "Dashboard" },
    { to: "/admin/booking", icon: <FaCalendarCheck />, text: "Bookings & Orders" },
    { to: "/admin/items", icon: <FaBoxesStacked />, text: "Equipment Inventory" },
    { to: "/admin/users", icon: <FaUsers />, text: "User Accounts" },
    { to: "/admin/addImage", icon: <FaImages />, text: "Gallery Manager" },
    { to: "/admin/inquiry", icon: <FaComments />, text: "Customer Inquiries" },
  ];

  if (!userValidated) {
    return (
      <div className="min-h-screen bg-[#0b0f19] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-slate-400">
          <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-xs uppercase tracking-wider font-semibold">
            Verifying Admin Security Clearance...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col">
      {/* Top Admin Header Bar */}
      <header className="h-16 bg-slate-950/90 border-b border-slate-800/80 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-40 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-2 rounded-xl bg-slate-900 text-slate-300 hover:text-white"
          >
            {sidebarOpen ? <FaTimes /> : <FaBars />}
          </button>
          <Logo />
          <span className="hidden sm:inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/30">
            Control Panel
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs border border-slate-800 transition"
          >
            <FaStore className="text-orange-400" />
            <span className="hidden sm:inline">View Live Storefront</span>
          </Link>

          <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-white leading-tight">
                {user?.firstname || "Admin"}
              </p>
              <p className="text-[10px] text-orange-400 font-semibold uppercase">Superadmin</p>
            </div>
            <button
              onClick={() => {
                logout();
                navigate("/");
              }}
              className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white transition"
              title="Sign Out of Admin Console"
            >
              <FaSignOutAlt size={14} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Admin Workspace with Sidebar */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside
          className={`fixed md:static inset-y-16 left-0 z-30 w-64 bg-slate-950 border-r border-slate-800/80 p-4 flex flex-col justify-between transition-transform duration-200 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
          }`}
        >
          <nav className="space-y-1.5">
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 px-3 pb-2 block">
              Management
            </span>
            {navItems.map((item) => {
              const active = location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                    active
                      ? "bg-gradient-to-r from-orange-600 to-amber-500 text-white shadow-lg shadow-orange-600/20"
                      : "text-slate-400 hover:text-white hover:bg-slate-900"
                  }`}
                >
                  <span className="text-sm">{item.icon}</span>
                  <span>{item.text}</span>
                </Link>
              );
            })}
          </nav>

          <div className="p-3 bg-slate-900/60 rounded-2xl border border-slate-800 text-xs text-slate-400 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-white">
              <FaShieldHalved className="text-emerald-400" />
              <span>KV Audio System</span>
            </div>
            <p className="text-[11px] text-slate-500">v2.4 Production Engine</p>
          </div>
        </aside>

        {/* Content View */}
        <main className="flex-1 bg-[#0b0f19] p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            <Routes>
              <Route path="/" element={<AdminDashboard />} />
              <Route path="/dashboard" element={<AdminDashboard />} />
              <Route path="/booking" element={<AdminOrdersPage />} />
              <Route path="/items" element={<AItems />} />
              <Route path="/items/add" element={<AddProduct />} />
              <Route path="/items/eddit" element={<UpdateItems />} />
              <Route path="/users" element={<AdminUser />} />
              <Route path="/addImage" element={<AdminAddImage />} />
              <Route path="/inquiry" element={<AdminInquiries />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}
