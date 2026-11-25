import React from "react";
import Inquery from "../../components/Inquery";
import Footer from "../../components/Footer";
import { FaLocationDot } from "react-icons/fa6";
import {
  FaPhone,
  FaEnvelope,
  FaClock,
  FaWhatsapp,
  FaHeadset,
} from "react-icons/fa";

export default function Contact() {
  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col justify-between">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400 mb-2">
            <FaHeadset /> Get In Touch
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Contact KV Audio Crew
          </h1>
          <p className="text-sm text-slate-400 mt-3 leading-relaxed">
            Need audio gear consultation, customized line array packages, or on-site sound engineering for your event? We are ready to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
              <h2 className="text-xl font-bold text-white pb-3 border-b border-slate-800">
                Direct Contact Points
              </h2>

              <div className="space-y-5 text-sm">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center shrink-0">
                    <FaPhone />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase font-bold text-slate-400">Call Us 24/7</h3>
                    <a
                      href="tel:0724455678"
                      className="text-white hover:text-orange-400 font-semibold block transition"
                    >
                      072-4455678
                    </a>
                    <span className="text-xs text-slate-500">Backup Line: 011-2345678</span>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <FaWhatsapp />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase font-bold text-slate-400">WhatsApp Dispatch</h3>
                    <a
                      href="https://wa.me/94724455678"
                      target="_blank"
                      rel="noreferrer"
                      className="text-white hover:text-emerald-300 font-semibold block transition"
                    >
                      +94 72 445 5678
                    </a>
                    <span className="text-xs text-slate-500">Fast response for availability checks</span>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
                    <FaEnvelope />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase font-bold text-slate-400">Email Inquiries</h3>
                    <a
                      href="mailto:kvaudio22@gmail.com"
                      className="text-white hover:text-sky-300 font-semibold block transition"
                    >
                      kvaudio22@gmail.com
                    </a>
                    <span className="text-xs text-slate-500">Formal quotation requests & RFPs</span>
                  </div>
                </div>

                {/* Warehouse Location */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                    <FaLocationDot />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase font-bold text-slate-400">Head Warehouse</h3>
                    <p className="text-white font-medium">501/5, Pitipana South, Homagama</p>
                    <span className="text-xs text-slate-500">Western Province, Sri Lanka</span>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
                    <FaClock />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase font-bold text-slate-400">Operational Hours</h3>
                    <p className="text-white font-medium">Open 365 Days a Year</p>
                    <span className="text-xs text-slate-500">9:00 AM – 8:00 PM (Emergency 24h)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Message Form */}
          <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 backdrop-blur-md shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-1">Send a Direct Message</h2>
            <p className="text-xs text-slate-400 mb-6">
              Fill out your details below and an acoustic technician will reach out immediately.
            </p>
            <Inquery />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
