import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchDashboardSummary } from "../services/dashboard";
import { useToast } from "../context/ToastContext";
import Spinner from "../components/Spinner";

const stats = [
  { key: "total_products", label: "Total Products", icon: BoxIcon, to: "/products" },
  { key: "total_customers", label: "Total Customers", icon: UserIcon, to: "/customers" },
  { key: "total_orders", label: "Total Orders", icon: ReceiptIcon, to: "/orders" },
];

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchDashboardSummary()
      .then((res) => active && setSummary(res.data))
      .catch((err) => active && showToast(err.friendlyMessage || "Failed to load dashboard", "error"))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) return <Spinner label="Loading dashboard" />;
  if (!summary) return null;

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow">Overview</p>
        <h1 className="mt-1 font-display text-3xl font-semibold text-ink">Dashboard</h1>
        <p className="mt-1.5 text-sm text-ink/55">A snapshot of products, customers, and orders.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map(({ key, label, icon: Icon, to }) => (
          <Link
            key={key}
            to={to}
            className="card group relative overflow-hidden p-5 transition hover:shadow-lifted"
          >
            <span className="absolute inset-x-0 top-0 h-[3px] bg-primary/15 transition-colors group-hover:bg-accent" />
            <div className="flex items-start justify-between">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink/45">
                {label}
              </p>
              <Icon className="h-4 w-4 text-ink/30" />
            </div>
            <p className="mt-3 font-display text-4xl font-semibold text-ink">{summary[key]}</p>
          </Link>
        ))}
      </div>

      <div className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-border bg-paper/60 px-5 py-4">
          <h2 className="font-display text-lg font-semibold text-ink">Low Stock Products</h2>
          <span className="badge bg-accent/15 text-accent-dark">
            Threshold · {summary.low_stock_threshold} units
          </span>
        </div>

        {summary.low_stock_products.length === 0 ? (
          <p className="px-5 py-6 text-sm text-ink/55">All products are sufficiently stocked.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-[11px] uppercase tracking-[0.08em] text-ink/45">
                  <th className="px-5 py-3 font-semibold">Product</th>
                  <th className="px-5 py-3 font-semibold">SKU</th>
                  <th className="px-5 py-3 font-semibold text-right">Stock Left</th>
                </tr>
              </thead>
              <tbody>
                {summary.low_stock_products.map((p) => (
                  <tr key={p.id} className="border-b border-border last:border-0 hover:bg-paper/50">
                    <td className="px-5 py-3 font-medium text-ink">{p.name}</td>
                    <td className="px-5 py-3 font-mono text-xs text-ink/60">{p.sku}</td>
                    <td className="px-5 py-3 text-right">
                      <span className="badge bg-danger/10 text-danger">{p.stock} left</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function BoxIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-4.5-9 4.5m18 0l-9 4.5m9-4.5v9l-9 4.5m0-9L3 7.5m9 4.5v9M3 7.5v9l9 4.5" />
    </svg>
  );
}
function UserIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} {...props}>
      <circle cx="12" cy="8" r="4" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
    </svg>
  );
}
function ReceiptIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 8h6M9 12h6" />
    </svg>
  );
}
