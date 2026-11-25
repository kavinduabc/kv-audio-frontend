import React from "react";
import { Link } from "react-router-dom";
import { FaLocationDot, FaWhatsapp, FaPhone, FaEnvelope, FaClock } from "react-icons/fa6";
import { FaFacebookF, FaInstagram, FaYoutube, FaSoundcloud } from "react-icons/fa";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800/80 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1: About & Logo */}
          <div className="space-y-4">
            <Logo size="large" />
            <p className="text-sm text-slate-400 leading-relaxed pt-2">
              KV Audio delivers industry-standard concert sound systems, moving head stage lighting, and professional event equipment rentals across Sri Lanka.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-orange-400 hover:border-orange-500/40 transition"
              >
                <FaFacebookF size={14} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-orange-400 hover:border-orange-500/40 transition"
              >
                <FaInstagram size={14} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-orange-400 hover:border-orange-500/40 transition"
              >
                <FaYoutube size={14} />
              </a>
              <a
                href="https://wa.me/94724455678"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400 hover:border-emerald-500/40 transition"
              >
                <FaWhatsapp size={15} />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orange-500"></span> Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-orange-400 transition">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link to="/items" className="text-slate-400 hover:text-orange-400 transition">
                  Equipment Catalog
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-slate-400 hover:text-orange-400 transition">
                  Live Event Gallery
                </Link>
              </li>
              <li>
                <Link to="/inquery" className="text-slate-400 hover:text-orange-400 transition">
                  Reviews & Inquiries
                </Link>
              </li>
              <li>
                <Link to="/booking" className="text-slate-400 hover:text-orange-400 transition">
                  Booking Cart & Quote
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-orange-400 transition">
                  Contact Sound Engineers
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Audio & Lighting Solutions */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500"></span> Sound & Stage Gear
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <span className="text-orange-500">▹</span> Line Array Sound Towers
              </li>
              <li className="flex items-center gap-2">
                <span className="text-orange-500">▹</span> Heavy Bass Subwoofers
              </li>
              <li className="flex items-center gap-2">
                <span className="text-orange-500">▹</span> Moving Head Stage Lights
              </li>
              <li className="flex items-center gap-2">
                <span className="text-orange-500">▹</span> Digital Audio Mixers & DSP
              </li>
              <li className="flex items-center gap-2">
                <span className="text-orange-500">▹</span> Wireless Shure / Sennheiser Mics
              </li>
              <li className="flex items-center gap-2">
                <span className="text-orange-500">▹</span> Smoke, Haze & Stage Effects
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Operations */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Contact & Warehouse
            </h3>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-3">
                <FaLocationDot className="text-orange-400 mt-1 shrink-0" />
                <span>501/5, Pitipana South, Homagama, Sri Lanka</span>
              </div>
              <div className="flex items-center gap-3">
                <FaPhone className="text-orange-400 shrink-0" />
                <a href="tel:0724455678" className="hover:text-white transition">
                  072-4455678 / 011-2345678
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FaWhatsapp className="text-emerald-400 shrink-0" />
                <a
                  href="https://wa.me/94724455678"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-emerald-300 transition"
                >
                  WhatsApp: +94 72 445 5678
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-orange-400 shrink-0" />
                <a href="mailto:kvaudio22@gmail.com" className="hover:text-white transition">
                  kvaudio22@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FaClock className="text-orange-400 shrink-0" />
                <span>365 Days, 9:00 AM – 8:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} KV Audio & Stage Lighting. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <span className="hover:text-slate-400 cursor-pointer">Rental Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Security Deposit</span>
            <span className="hover:text-slate-400 cursor-pointer">Privacy Notice</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
