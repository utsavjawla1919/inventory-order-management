import React, { useEffect, useState } from "react";

const emptyForm = { name: "", sku: "", price: "", stock: "" };

export default function ProductFormModal({ open, initialData, onClose, onSubmit, submitting }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (open) {
      setForm(
        initialData
          ? {
              name: initialData.name,
              sku: initialData.sku,
              price: String(initialData.price),
              stock: String(initialData.stock),
            }
          : emptyForm
      );
      setErrors({});
    }
  }, [open, initialData]);

  if (!open) return null;

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Product name is required";
    if (!form.sku.trim()) next.sku = "SKU is required";
    if (form.price === "" || Number(form.price) <= 0) next.price = "Price must be greater than 0";
    if (form.stock === "" || Number(form.stock) < 0 || !Number.isInteger(Number(form.stock)))
      next.stock = "Stock must be a whole number, 0 or more";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      name: form.name.trim(),
      sku: form.sku.trim().toUpperCase(),
      price: Number(form.price),
      stock: Number(form.stock),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-4">
      <div className="card w-full max-w-md p-6">
        <h3 className="font-display text-lg font-semibold text-ink">
          {initialData ? "Edit Product" : "Add Product"}
        </h3>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="label" htmlFor="name">Product Name</label>
            <input
              id="name"
              className="input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Wireless Mouse"
            />
            {errors.name && <p className="mt-1 text-xs text-danger">{errors.name}</p>}
          </div>

          <div>
            <label className="label" htmlFor="sku">SKU</label>
            <input
              id="sku"
              className="input font-mono"
              value={form.sku}
              onChange={(e) => setForm({ ...form, sku: e.target.value })}
              placeholder="e.g. WM-1001"
            />
            {errors.sku && <p className="mt-1 text-xs text-danger">{errors.sku}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label" htmlFor="price">Price ($)</label>
              <input
                id="price"
                type="number"
                step="0.01"
                min="0"
                className="input"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                placeholder="0.00"
              />
              {errors.price && <p className="mt-1 text-xs text-danger">{errors.price}</p>}
            </div>
            <div>
              <label className="label" htmlFor="stock">Stock</label>
              <input
                id="stock"
                type="number"
                min="0"
                step="1"
                className="input"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                placeholder="0"
              />
              {errors.stock && <p className="mt-1 text-xs text-danger">{errors.stock}</p>}
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? "Saving…" : initialData ? "Save Changes" : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
