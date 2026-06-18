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
        <h1 className="font-display text-2xl font-semibold text-ink">Dashboard</h1>
        <p className="mt-1 text-sm text-ink/60">A snapshot of products, customers, and orders.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map(({ key, label, icon: Icon, to }) => (
          <Link key={key} to={to} className="card flex items-center gap-4 p-5 transition hover:border-primary/40">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-ink/50">{label}</p>
              <p className="font-display text-2xl font-semibold text-ink">{summary[key]}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="card p-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-semibold text-ink">Low Stock Products</h2>
          <span className="badge bg-accent/10 text-accent">
            Threshold: {summary.low_stock_threshold} units
          </span>
        </div>

        {summary.low_stock_products.length === 0 ? (
          <p className="mt-4 text-sm text-ink/60">All products are sufficiently stocked. 🎉</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-wide text-ink/50">
                  <th className="py-2 pr-4 font-medium">Product</th>
                  <th className="py-2 pr-4 font-medium">SKU</th>
                  <th className="py-2 pr-4 font-medium">Stock Left</th>
                </tr>
              </thead>
              <tbody>
                {summary.low_stock_products.map((p) => (
                  <tr key={p.id} className="border-b border-border last:border-0">
                    <td className="py-2 pr-4 font-medium text-ink">{p.name}</td>
                    <td className="py-2 pr-4 font-mono text-xs text-ink/70">{p.sku}</td>
                    <td className="py-2 pr-4">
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
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-4.5-9 4.5m18 0l-9 4.5m9-4.5v9l-9 4.5m0-9L3 7.5m9 4.5v9M3 7.5v9l9 4.5" />
    </svg>
  );
}
function UserIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <circle cx="12" cy="8" r="4" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
    </svg>
  );
}
function ReceiptIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 8h6M9 12h6" />
    </svg>
  );
}
