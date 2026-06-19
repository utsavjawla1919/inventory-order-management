import React from "react";
import { Link } from "react-router-dom";
import EmptyState from "./EmptyState";

export default function OrderList({ orders, onDelete }) {
  if (orders.length === 0) {
    return (
      <EmptyState title="No orders yet" message="Create your first order to see it listed here." />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-border bg-paper/50 text-[11px] uppercase tracking-[0.08em] text-ink/45">
            <th className="px-4 py-3 font-semibold">Order</th>
            <th className="px-4 py-3 font-semibold">Customer</th>
            <th className="px-4 py-3 font-semibold">Items</th>
            <th className="px-4 py-3 font-semibold text-right">Total</th>
            <th className="px-4 py-3 font-semibold">Date</th>
            <th className="px-4 py-3 font-semibold text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id} className="border-b border-border last:border-0 hover:bg-paper/50">
              <td className="px-4 py-3 font-mono text-xs text-ink/60">#{o.id}</td>
              <td className="px-4 py-3 font-medium text-ink">{o.customer_name}</td>
              <td className="px-4 py-3 text-ink/60">{o.items?.length ?? 0} item(s)</td>
              <td className="px-4 py-3 text-right font-mono text-ink/80">${Number(o.total_amount).toFixed(2)}</td>
              <td className="px-4 py-3 text-ink/60">
                {new Date(o.created_at).toLocaleDateString()}
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-3">
                  <Link to={`/orders/${o.id}`} className="text-xs font-medium text-primary hover:underline">
                    View
                  </Link>
                  <button
                    type="button"
                    className="text-xs font-medium text-danger hover:underline"
                    onClick={() => onDelete(o)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
