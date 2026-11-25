import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { FaPaperPlane, FaUser, FaPhone, FaCommentDots } from "react-icons/fa";

export default function Inquery({ onSubmitted }) {
  const { user } = useAuth();
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      if (user.email && !email) setEmail(user.email);
      if (user.phoneNumber && !phone) setPhone(user.phoneNumber);
    }
  }, [user]);

  function handleInquery(e) {
    e.preventDefault();
    if (!email || !phone || !message) {
      toast.error("Please fill out all fields.");
      return;
    }

    setSubmitting(true);
    const token = localStorage.getItem("token");
    const data = { email, phone, message };

    axios
      .post(`${import.meta.env.VITE_BACKEND_URL}/api/inquiry`, data, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })
      .then((res) => {
        toast.success("Thank you! Your message/inquiry has been received.");
        setMessage("");
        if (onSubmitted) onSubmitted();
      })
      .catch((err) => {
        console.error("Inquiry error:", err);
        toast.error(err?.response?.data?.error || "Failed to submit inquiry.");
      })
      .finally(() => {
        setSubmitting(false);
      });
  }

  return (
    <form onSubmit={handleInquery} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Email or Name Input */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            Your Email or Name
          </label>
          <div className="relative">
            <FaUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs" />
            <input
              type="text"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
              required
            />
          </div>
        </div>

        {/* Phone Input */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            Contact Number (Phone / WhatsApp)
          </label>
          <div className="relative">
            <FaPhone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs" />
            <input
              type="text"
              placeholder="e.g. 072-4455678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
              required
            />
          </div>
        </div>
      </div>

      {/* Message textarea */}
      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-1.5">
          Event Inquiries, Equipment Questions or Feedback
        </label>
        <div className="relative">
          <textarea
            placeholder="Share details about your event, venue location, or questions regarding line array or stage light requirements..."
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full p-3.5 bg-slate-950 border border-slate-700/80 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 resize-none leading-relaxed"
            required
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={submitting}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white font-bold text-xs shadow-lg shadow-orange-600/30 transition disabled:opacity-50 flex items-center gap-2"
        >
          {submitting ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <FaPaperPlane size={11} />
              <span>Submit Message / Inquiry</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
