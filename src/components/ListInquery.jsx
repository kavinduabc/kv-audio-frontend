import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import Inquery from "./Inquery";
import Footer from "./Footer";
import { FaComments, FaCheckCircle, FaClock, FaReply, FaUserCheck } from "react-icons/fa";

export default function ListInquery() {
  const [inqueries, setInqueries] = useState([]);
  const [state, setState] = useState("loading");

  const fetchInquiries = () => {
    const token = localStorage.getItem("token");
    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/api/inquiry`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })
      .then((res) => {
        setInqueries(Array.isArray(res.data) ? res.data : []);
        setState("loaded");
      })
      .catch((err) => {
        console.error("Failed to load inquiries:", err);
        setState("failed");
      });
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col justify-between">
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full space-y-10">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400 mb-2">
            <FaComments /> Feedback & Inquiries
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Customer Inquiries & Reviews
          </h1>
          <p className="text-sm text-slate-400 mt-2">
            Ask our sound engineering team questions about system specifications, request quotations, or browse recent community feedback.
          </p>
        </div>

        {/* Submit Inquiry Form Card */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 backdrop-blur-md shadow-xl">
          <h2 className="text-lg font-bold text-white mb-1">Send an Inquiry or Feedback</h2>
          <p className="text-xs text-slate-400 mb-6">
            Our audio production team replies promptly to all event queries.
          </p>
          <Inquery onSubmitted={fetchInquiries} />
        </div>

        {/* Inquiries & Comments Board */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 backdrop-blur-md shadow-xl">
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800">
            <div>
              <h2 className="text-lg font-bold text-white">Recent Inquiries & Discussions</h2>
              <p className="text-xs text-slate-400">Total {inqueries.length} questions & reviews recorded</p>
            </div>
          </div>

          {state === "loading" ? (
            <div className="space-y-4">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-28 bg-slate-950/60 rounded-2xl animate-pulse border border-slate-800" />
              ))}
            </div>
          ) : inqueries.length === 0 ? (
            <div className="text-center py-16 text-slate-500">
              <FaComments className="text-3xl mx-auto mb-2 opacity-40" />
              <p className="text-sm">No inquiries yet. Be the first to leave a message above!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {inqueries.map((inq) => (
                <div
                  key={inq._id || inq.id}
                  className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-5 hover:border-slate-700 transition"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-slate-800 to-slate-700 text-slate-200 text-xs font-bold flex items-center justify-center">
                        {inq.email ? inq.email[0].toUpperCase() : "U"}
                      </div>
                      <div>
                        <span className="text-sm font-semibold text-white">{inq.email}</span>
                        {inq.phone && (
                          <span className="text-[11px] text-slate-500 ml-2">
                            ({inq.phone.replace(/(\d{3})\d{4}(\d{3})/, "$1****$2")})
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {inq.date && (
                        <span className="text-[11px] text-slate-500 flex items-center gap-1">
                          <FaClock className="text-[9px]" /> {new Date(inq.date).toLocaleDateString()}
                        </span>
                      )}
                      {inq.isResolved ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                          <FaCheckCircle className="text-[9px]" /> Resolved
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
                          ● In Review
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-10">
                    {inq.message}
                  </p>

                  {/* Team Response if present */}
                  {inq.response && inq.response !== "No response yet" && (
                    <div className="mt-3 ml-10 p-3.5 rounded-xl bg-orange-500/5 border border-orange-500/20 text-xs text-orange-200 space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-orange-400">
                        <FaReply size={10} />
                        <span>KV Audio Support Team:</span>
                      </div>
                      <p className="leading-relaxed text-slate-300">{inq.response}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
