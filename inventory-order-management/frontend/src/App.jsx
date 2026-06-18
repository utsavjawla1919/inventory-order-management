import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Customers from "./pages/Customers";
import Orders from "./pages/Orders";
import OrderDetails from "./pages/OrderDetails";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/orders/:id" element={<OrderDetails />} />
        <Route
          path="*"
          element={
            <div className="py-16 text-center">
              <h1 className="font-display text-2xl font-semibold text-ink">404</h1>
              <p className="mt-1 text-sm text-ink/60">Page not found.</p>
            </div>
          }
        />
      </Routes>
    </Layout>
  );
}
