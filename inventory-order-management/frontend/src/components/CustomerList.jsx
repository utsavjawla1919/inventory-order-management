import React from "react";
import EmptyState from "./EmptyState";

export default function CustomerList({ customers, onDelete }) {
  if (customers.length === 0) {
    return (
      <EmptyState title="No customers yet" message="Add a customer to start creating orders." />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-border bg-paper/50 text-[11px] uppercase tracking-[0.08em] text-ink/45">
            <th className="px-4 py-3 font-semibold">Name</th>
            <th className="px-4 py-3 font-semibold">Email</th>
            <th className="px-4 py-3 font-semibold">Phone</th>
            <th className="px-4 py-3 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((c) => (
            <tr key={c.id} className="border-b border-border last:border-0 hover:bg-paper/50">
              <td className="px-4 py-3 font-medium text-ink">{c.full_name}</td>
              <td className="px-4 py-3 text-ink/70">{c.email}</td>
              <td className="px-4 py-3 font-mono text-xs text-ink/70">{c.phone}</td>
              <td className="px-4 py-3 text-right">
                <button
                  type="button"
                  className="rounded-md px-2 py-1 text-xs font-medium text-danger hover:bg-danger/10"
                  onClick={() => onDelete(c)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
