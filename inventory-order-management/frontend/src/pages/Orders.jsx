import React, { useCallback, useEffect, useState } from "react";
import { fetchOrders, createOrder, deleteOrder } from "../services/orders";
import { fetchCustomers } from "../services/customers";
import { fetchProducts } from "../services/products";
import { useToast } from "../context/ToastContext";
import Spinner from "../components/Spinner";
import Pagination from "../components/Pagination";
import OrderList from "../components/OrderList";
import OrderFormModal from "../components/OrderFormModal";
import ConfirmDialog from "../components/ConfirmDialog";

const PAGE_SIZE = 10;

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const { showToast } = useToast();

  const load = useCallback(() => {
    setLoading(true);
    fetchOrders({ page, page_size: PAGE_SIZE })
      .then((res) => {
        setOrders(res.data.items);
        setTotal(res.data.total);
      })
      .catch((err) => showToast(err.friendlyMessage || "Failed to load orders", "error"))
      .finally(() => setLoading(false));
  }, [page, showToast]);

  useEffect(() => {
    load();
  }, [load]);

  const openModal = async () => {
    try {
      const [customersRes, productsRes] = await Promise.all([
        fetchCustomers({ page: 1, page_size: 100 }),
        fetchProducts({ page: 1, page_size: 100 }),
      ]);
      setCustomers(customersRes.data.items);
      setProducts(productsRes.data.items);
      setModalOpen(true);
    } catch (err) {
      showToast(err.friendlyMessage || "Failed to load customers/products", "error");
    }
  };

  const handleSubmit = async (data) => {
    setSubmitting(true);
    try {
      await createOrder(data);
      showToast("Order placed successfully");
      setModalOpen(false);
      setPage(1);
      load();
    } catch (err) {
      showToast(err.friendlyMessage || "Failed to place order", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteOrder(deleteTarget.id);
      showToast("Order deleted and stock restored");
      setDeleteTarget(null);
      load();
    } catch (err) {
      showToast(err.friendlyMessage || "Failed to delete order", "error");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="eyebrow">Fulfillment</p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-ink">Orders</h1>
          <p className="mt-1.5 text-sm text-ink/55">Track and manage customer orders.</p>
        </div>
        <button type="button" className="btn-primary" onClick={openModal}>
          + Create Order
        </button>
      </div>

      <div className="card">
        {loading ? (
          <Spinner label="Loading orders" />
        ) : (
          <>
            <OrderList orders={orders} onDelete={setDeleteTarget} />
            <Pagination page={page} pageSize={PAGE_SIZE} total={total} onPageChange={setPage} />
          </>
        )}
      </div>

      <OrderFormModal
        open={modalOpen}
        customers={customers}
        products={products}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        submitting={submitting}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete order?"
        message={
          deleteTarget
            ? `Order #${deleteTarget.id} will be cancelled and stock will be restored.`
            : ""
        }
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
