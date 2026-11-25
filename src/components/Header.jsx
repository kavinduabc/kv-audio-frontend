import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaShoppingCart,
  FaUser,
  FaBars,
  FaTimes,
  FaPhoneAlt,
  FaSignOutAlt,
  FaShieldAlt,
  FaChevronDown,
  FaComments,
  FaImages,
  FaHeadphones,
} from "react-icons/fa";
import { FiLogIn, FiUserCheck } from "react-icons/fi";
import Logo from "./Logo";
import { useAuth } from "../context/AuthContext";
import { getCartTotalItems, loadCart } from "../Utils/Cart";
import toast from "react-hot-toast";

export default function Header() {
  const { user, isLoggedIn, isAdmin, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [cartCount, setCartCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Sync cart counter
  useEffect(() => {
    const updateCount = () => {
      const cart = loadCart();
      setCartCount(getCartTotalItems(cart));
    };

    updateCount();
    window.addEventListener("cartUpdated", updateCount);
    window.addEventListener("storage", updateCount);
    return () => {
      window.removeEventListener("cartUpdated", updateCount);
      window.removeEventListener("storage", updateCount);
    };
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/");
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Equipment", path: "/items" },
    { name: "Live Gallery", path: "/gallery" },
    { name: "Reviews & Inquiries", path: "/inquery" },
    { name: "Contact", path: "/contact" },
  ];

  const resolveAvatar = (pic) => {
    if (!pic) return null;
    if (typeof pic === "string" && pic.startsWith("http")) return pic;
    return `${import.meta.env.VITE_BACKEND_URL}/uploads/${pic}`;
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Notification / Hotline Bar */}
      <div className="bg-slate-950/80 border-b border-slate-800/80 px-4 sm:px-8 py-1.5 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-orange-400 font-medium">
              <FaPhoneAlt className="text-[10px]" /> Hotline: 072-4455678
            </span>
            <span className="hidden md:inline text-slate-600">|</span>
            <span className="hidden md:inline text-slate-400">
              ⚡ Professional Line Array Sound & Intelligent Stage Lighting Rentals
            </span>
          </div>
          <div className="flex items-center gap-3 text-[11px]">
            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-semibold">
              ● Ready for Booking
            </span>
            <span className="hidden sm:inline text-slate-400">365 Days Support</span>
          </div>
        </div>
      </div>

      {/* Main Frosted Glass Navbar */}
      <nav className="glass-panel border-b border-slate-800/90 shadow-xl shadow-black/30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <Logo />

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive =
                link.path === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(link.path);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative ${
                    isActive
                      ? "text-orange-400 bg-orange-500/10 font-semibold"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4 h-0.5 bg-orange-500 rounded-full"></span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Action Area: Cart & Auth */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* Cart Button */}
            <Link
              to="/booking"
              className="relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/60 hover:border-orange-500/40 transition-all duration-200 group"
              title="View Cart & Booking Request"
            >
              <div className="relative">
                <FaShoppingCart className="text-base text-slate-300 group-hover:text-orange-400 transition" />
                {cartCount > 0 && (
                  <span className="absolute -top-2.5 -right-2.5 bg-gradient-to-r from-orange-600 to-amber-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="text-sm font-medium">Cart</span>
            </Link>

            {/* Auth Dropdown or Login Button */}
            {isLoggedIn ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/60 transition focus:outline-none"
                >
                  {user?.profilePicture ? (
                    <img
                      src={resolveAvatar(user.profilePicture)}
                      alt="avatar"
                      className="w-8 h-8 rounded-full object-cover border border-orange-500/50"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-600 to-amber-500 text-white text-xs font-bold flex items-center justify-center shadow">
                      {user?.firstname ? user.firstname[0].toUpperCase() : "U"}
                    </div>
                  )}
                  <div className="text-left hidden md:block">
                    <p className="text-xs font-semibold text-white leading-tight">
                      {user?.firstname || "User"}
                    </p>
                    <p className="text-[10px] text-orange-400 uppercase tracking-wider font-bold">
                      {user?.role || "Customer"}
                    </p>
                  </div>
                  <FaChevronDown className="text-slate-400 text-xs ml-1" />
                </button>

                {/* Dropdown Menu */}
                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl py-2 z-50 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150">
                    <div className="px-4 py-2.5 border-b border-slate-800">
                      <p className="text-xs text-slate-400">Signed in as</p>
                      <p className="text-sm font-semibold text-white truncate">
                        {user?.email}
                      </p>
                    </div>

                    <Link
                      to="/userprofile"
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-slate-800/80 transition"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <FaUser className="text-orange-400" />
                      <span>My Profile & Orders</span>
                    </Link>

                    {isAdmin && (
                      <Link
                        to="/admin/dashboard"
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-amber-300 hover:text-amber-200 hover:bg-amber-500/10 transition"
                        onClick={() => setUserDropdownOpen(false)}
                      >
                        <FaShieldAlt className="text-amber-400" />
                        <span>Admin Console</span>
                      </Link>
                    )}

                    <div className="border-t border-slate-800 my-1"></div>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition text-left"
                    >
                      <FaSignOutAlt />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium text-slate-200 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/60 transition"
                >
                  <FiLogIn className="text-base text-orange-400" />
                  <span>Sign In</span>
                </Link>
                <Link
                  to="/signup"
                  className="hidden md:flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 shadow-md shadow-orange-600/30 hover:shadow-orange-500/50 transition transform hover:-translate-y-0.5"
                >
                  <span>Register</span>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <Link
              to="/booking"
              className="relative p-2.5 rounded-lg bg-slate-800 text-slate-200"
            >
              <FaShoppingCart />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-lg bg-slate-800 text-slate-200 hover:text-white hover:bg-slate-700 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-slate-800 bg-slate-950/95 backdrop-blur-xl px-4 py-4 space-y-2 animate-in slide-in-from-top-4 duration-200">
            {navLinks.map((link) => {
              const isActive =
                link.path === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(link.path);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-medium ${
                    isActive
                      ? "text-orange-400 bg-orange-500/10 font-semibold"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            <div className="border-t border-slate-800 pt-3 space-y-2">
              {isLoggedIn ? (
                <>
                  <Link
                    to="/userprofile"
                    className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-slate-800"
                  >
                    <FaUser className="text-orange-400" />
                    <span>My Profile ({user?.firstname})</span>
                  </Link>
                  {isAdmin && (
                    <Link
                      to="/admin/dashboard"
                      className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium text-amber-300 bg-amber-500/10"
                    >
                      <FaShieldAlt className="text-amber-400" />
                      <span>Admin Console</span>
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/10 text-left"
                  >
                    <FaSignOutAlt />
                    <span>Sign Out</span>
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <Link
                    to="/login"
                    className="text-center py-2.5 rounded-xl text-sm font-medium text-slate-200 bg-slate-800 border border-slate-700"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    className="text-center py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-orange-600 to-amber-500 shadow"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
