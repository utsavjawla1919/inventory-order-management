import React from "react";

export default function StockBadge({ stock, threshold = 10 }) {
  if (stock <= 0) {
    return <span className="badge bg-danger/10 text-danger">Out of stock</span>;
  }
  if (stock <= threshold) {
    return <span className="badge bg-accent/10 text-accent">Low stock · {stock}</span>;
  }
  return <span className="badge bg-success/10 text-success">In stock · {stock}</span>;
}
