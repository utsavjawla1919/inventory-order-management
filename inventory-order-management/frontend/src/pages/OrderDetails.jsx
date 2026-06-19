import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchOrder } from "../services/orders";
import { useToast } from "../context/ToastContext";
import Spinner from "../components/Spinner";

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchOrder(id)
      .then((res) => active && setOrder(res.data))
      .catch((err) => active && showToast(err.friendlyMessage || "Failed to load order", "error"))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (loading) return <Spinner label="Loading order" />;
  if (!order) return null;

  return (
    <div className="space-y-6">
      <div>
        <Link to="/orders" className="text-sm font-medium text-primary hover:underline">
          ← Back to Orders
        </Link>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
          Order #{order.id}
        </h1>
        <p className="mt-1.5 text-sm text-ink/55">
          Placed on {new Date(order.created_at).toLocaleString()}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="card relative overflow-hidden p-5">
          <span className="absolute inset-x-0 top-0 h-[3px] bg-primary/15" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink/45">Customer</p>
          <p className="mt-2 font-display text-xl font-semibold text-ink">{order.customer_name}</p>
        </div>
        <div className="card relative overflow-hidden p-5">
          <span className="absolute inset-x-0 top-0 h-[3px] bg-accent" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink/45">Order Total</p>
          <p className="mt-2 font-mono text-xl font-semibold text-ink">
            ${Number(order.total_amount).toFixed(2)}
          </p>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="border-b border-border bg-paper/60 px-5 py-4">
          <h2 className="font-display text-lg font-semibold text-ink">Items</h2>
        </div>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-paper/50 text-[11px] uppercase tracking-[0.08em] text-ink/45">
              <th className="px-5 py-3 font-semibold">Product</th>
              <th className="px-5 py-3 font-semibold text-right">Unit Price</th>
              <th className="px-5 py-3 font-semibold text-right">Quantity</th>
              <th className="px-5 py-3 font-semibold text-right">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item) => (
              <tr key={item.id} className="border-b border-border last:border-0 hover:bg-paper/40">
                <td className="px-5 py-3 font-medium text-ink">{item.product_name}</td>
                <td className="px-5 py-3 text-right font-mono text-ink/70">${Number(item.unit_price).toFixed(2)}</td>
                <td className="px-5 py-3 text-right text-ink/70">{item.quantity}</td>
                <td className="px-5 py-3 text-right font-mono font-medium text-ink">
                  ${Number(item.subtotal).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
