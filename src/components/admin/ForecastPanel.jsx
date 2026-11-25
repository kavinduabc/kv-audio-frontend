import { useEffect, useState } from "react";
import axios from "axios";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const API = import.meta.env.VITE_BACKEND_URL;
const CATEGORY_COLORS = ["#38bdf8", "#f59e0b", "#a78bfa", "#34d399", "#fb7185"];

export default function ForecastPanel() {
  const [days, setDays] = useState(30);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const token = localStorage.getItem("token");

    setLoading(true);
    setError("");
    axios
      .get(`${API}/api/forecast/summary?days=${days}`, {
        headers: { Authorization: `Bearer ${token}` },
        signal: controller.signal,
      })
      .then((response) => {
        setData(response.data);
      })
      .catch((requestError) => {
        if (!axios.isCancel(requestError)) {
          setError("Could not load the forecast.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [days, reload]);

  if (loading) {
    return <p className="my-6 text-sm text-slate-400">Loading forecast...</p>;
  }

  if (error) {
    return (
      <div className="my-6 rounded-xl border border-rose-500/30 bg-slate-900 p-5">
        <p className="text-sm text-rose-400">{error}</p>
        <button
          type="button"
          onClick={() => setReload((value) => value + 1)}
          className="mt-3 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-700"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!data || !Array.isArray(data.byCategory) || data.byCategory.length === 0) {
    return (
      <div className="my-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
        <h2 className="text-lg font-bold text-white">Rental demand forecast</h2>
        <p className="mt-2 text-sm text-slate-400">
          No forecast is available yet. Import a 90-day forecast CSV or run the
          forecasting job after at least 60 days of rental history are available.
        </p>
      </div>
    );
  }

  const categories = Array.isArray(data.categories) ? data.categories : [];
  const alerts = Array.isArray(data.alerts) ? data.alerts : [];

  return (
    <section className="my-6 space-y-5 rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl sm:p-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-white">Rental demand forecast</h2>
          <p className="mt-1 text-xs text-slate-400">
            Updated{" "}
            {data.generatedAt
              ? new Date(data.generatedAt).toLocaleString()
              : "not yet generated"}
          </p>
        </div>
        <label className="flex items-center gap-2 text-xs text-slate-300">
          Forecast horizon
          <select
            value={days}
            onChange={(event) => setDays(Number(event.target.value))}
            className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 text-white"
          >
            <option value={14}>Next 14 days</option>
            <option value={30}>Next 30 days</option>
            <option value={60}>Next 60 days</option>
            <option value={90}>Next 90 days</option>
          </select>
        </label>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-slate-200">
          Expected rental units per day, by category
        </h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.byCategory} margin={{ top: 8, right: 12, left: 0, bottom: 4 }}>
              <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
              <XAxis dataKey="date" tick={{ fill: "#94a3b8", fontSize: 10 }} />
              <YAxis allowDecimals={false} tick={{ fill: "#94a3b8", fontSize: 10 }} />
              <Tooltip
                contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155" }}
                labelStyle={{ color: "#f8fafc" }}
              />
              <Legend />
              {categories.map((category, index) => (
                <Line
                  key={category.key}
                  type="monotone"
                  dataKey={category.key}
                  name={category.label}
                  stroke={CATEGORY_COLORS[index % CATEGORY_COLORS.length]}
                  dot={false}
                  strokeWidth={2}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-2 text-[11px] text-slate-500">
          Values are model estimates, not guaranteed bookings.
        </p>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-slate-200">
          Stock planning alerts
        </h3>
        {alerts.length === 0 ? (
          <p className="text-sm text-emerald-400">No stock risks in this period.</p>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full min-w-[760px] text-left text-xs">
              <thead className="bg-slate-950 text-[10px] uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="p-3">Product</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">In stock</th>
                  <th className="p-3">Peak upper estimate</th>
                  <th className="p-3">Peak date</th>
                  <th className="p-3">Alert days</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {alerts.map((alert) => {
                  const status = {
                    shortage_risk: ["Shortage risk", "bg-rose-600"],
                    watch: ["Watch", "bg-amber-500"],
                    inventory_unknown: ["Set inventory", "bg-slate-600"],
                  }[alert.level] || ["Review", "bg-slate-600"];

                  return (
                    <tr key={alert.productKey}>
                      <td className="p-3 font-medium text-white">{alert.productName}</td>
                      <td className="p-3 capitalize">{alert.category}</td>
                      <td className="p-3">
                        {alert.inventory == null ? "Not set" : alert.inventory}
                      </td>
                      <td className="p-3">{Number(alert.peakUnits).toFixed(1)}</td>
                      <td className="p-3">{alert.peakDate}</td>
                      <td className="p-3">{alert.riskDays}</td>
                      <td className="p-3">
                        <span className={`rounded px-2 py-1 text-[10px] font-semibold text-white ${status[1]}`}>
                          {status[0]}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
