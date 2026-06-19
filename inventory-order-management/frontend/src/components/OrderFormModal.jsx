import React, { useEffect, useState } from "react";

export default function OrderFormModal({ open, customers, products, onClose, onSubmit, submitting }) {
  const [customerId, setCustomerId] = useState("");
  const [lines, setLines] = useState([{ productId: "", quantity: 1 }]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setCustomerId("");
      setLines([{ productId: "", quantity: 1 }]);
      setError("");
    }
  }, [open]);

  if (!open) return null;

  const productById = (id) => products.find((p) => String(p.id) === String(id));

  const addLine = () => setLines([...lines, { productId: "", quantity: 1 }]);
  const removeLine = (idx) => setLines(lines.filter((_, i) => i !== idx));
  const updateLine = (idx, patch) =>
    setLines(lines.map((l, i) => (i === idx ? { ...l, ...patch } : l)));

  const total = lines.reduce((sum, l) => {
    const product = productById(l.productId);
    if (!product || !l.quantity) return sum;
    return sum + Number(product.price) * Number(l.quantity);
  }, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!customerId) {
      setError("Please select a customer");
      return;
    }
    const validLines = lines.filter((l) => l.productId && Number(l.quantity) > 0);
    if (validLines.length === 0) {
      setError("Add at least one product with a quantity greater than 0");
      return;
    }

    for (const line of validLines) {
      const product = productById(line.productId);
      if (product && Number(line.quantity) > product.stock) {
        setError(
          `Only ${product.stock} unit(s) of "${product.name}" available in stock`
        );
        return;
      }
    }

    onSubmit({
      customer_id: Number(customerId),
      items: validLines.map((l) => ({
        product_id: Number(l.productId),
        quantity: Number(l.quantity),
      })),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-4 py-8">
      <div className="card w-full max-w-2xl max-h-full overflow-y-auto p-6">
        <h3 className="font-display text-xl font-semibold text-ink">Create Order</h3>
        <form onSubmit={handleSubmit} className="mt-4 space-y-5">
          <div>
            <label className="label" htmlFor="customer">Customer</label>
            <select
              id="customer"
              className="input"
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
            >
              <option value="">Select a customer…</option>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.full_name} ({c.email})
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <span className="label !mb-0">Products</span>
              <button type="button" className="text-xs font-medium text-primary hover:underline" onClick={addLine}>
                + Add another product
              </button>
            </div>

            <div className="mt-2 space-y-3">
              {lines.map((line, idx) => {
                const product = productById(line.productId);
                return (
                  <div key={idx} className="flex items-start gap-2">
                    <select
                      className="input flex-1"
                      value={line.productId}
                      onChange={(e) => updateLine(idx, { productId: e.target.value })}
                    >
                      <option value="">Select product…</option>
                      {products.map((p) => (
                        <option key={p.id} value={p.id} disabled={p.stock <= 0}>
                          {p.name} — ${Number(p.price).toFixed(2)} ({p.stock} in stock)
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      min="1"
                      max={product ? product.stock : undefined}
                      className="input w-24"
                      value={line.quantity}
                      onChange={(e) => updateLine(idx, { quantity: e.target.value })}
                    />
                    {lines.length > 1 && (
                      <button
                        type="button"
                        className="mt-2 text-ink/40 hover:text-danger"
                        onClick={() => removeLine(idx)}
                        aria-label="Remove product line"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {error && (
            <p className="rounded-md bg-danger/10 px-3 py-2 text-sm text-danger">{error}</p>
          )}

          <div className="flex items-center justify-between rounded-md bg-paper px-4 py-3">
            <span className="text-sm font-medium text-ink/70">Order Total</span>
            <span className="font-mono text-lg font-semibold text-ink">${total.toFixed(2)}</span>
          </div>

          <div className="flex justify-end gap-3">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? "Placing order…" : "Place Order"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
