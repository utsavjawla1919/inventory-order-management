import React from "react";
import StockBadge from "./StockBadge";
import EmptyState from "./EmptyState";

export default function ProductTable({ products, onEdit, onDelete }) {
  if (products.length === 0) {
    return (
      <EmptyState
        title="No products yet"
        message="Add your first product to start tracking inventory."
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-border bg-paper/50 text-[11px] uppercase tracking-[0.08em] text-ink/45">
            <th className="px-4 py-3 font-semibold">Product</th>
            <th className="px-4 py-3 font-semibold">SKU</th>
            <th className="px-4 py-3 font-semibold text-right">Price</th>
            <th className="px-4 py-3 font-semibold">Stock</th>
            <th className="px-4 py-3 font-semibold text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="border-b border-border last:border-0 hover:bg-paper/50">
              <td className="px-4 py-3 font-medium text-ink">{p.name}</td>
              <td className="px-4 py-3 font-mono text-xs text-ink/60">{p.sku}</td>
              <td className="px-4 py-3 text-right font-mono text-ink/80">${Number(p.price).toFixed(2)}</td>
              <td className="px-4 py-3"><StockBadge stock={p.stock} /></td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    className="rounded-md px-2 py-1 text-xs font-medium text-primary hover:bg-primary/10"
                    onClick={() => onEdit(p)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="rounded-md px-2 py-1 text-xs font-medium text-danger hover:bg-danger/10"
                    onClick={() => onDelete(p)}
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
