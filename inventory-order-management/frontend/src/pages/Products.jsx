import React, { useCallback, useEffect, useState } from "react";
import { fetchProducts, createProduct, updateProduct, deleteProduct } from "../services/products";
import { useToast } from "../context/ToastContext";
import Spinner from "../components/Spinner";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import ProductTable from "../components/ProductTable";
import ProductFormModal from "../components/ProductFormModal";
import ConfirmDialog from "../components/ConfirmDialog";

const PAGE_SIZE = 10;

export default function Products() {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { showToast } = useToast();

  const load = useCallback(() => {
    setLoading(true);
    fetchProducts({ page, page_size: PAGE_SIZE, search: search || undefined })
      .then((res) => {
        setProducts(res.data.items);
        setTotal(res.data.total);
      })
      .catch((err) => showToast(err.friendlyMessage || "Failed to load products", "error"))
      .finally(() => setLoading(false));
  }, [page, search, showToast]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    setPage(1);
  }, [search]);

  const openAddModal = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  const handleSubmit = async (data) => {
    setSubmitting(true);
    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, data);
        showToast("Product updated successfully");
      } else {
        await createProduct(data);
        showToast("Product added successfully");
      }
      setModalOpen(false);
      load();
    } catch (err) {
      showToast(err.friendlyMessage || "Failed to save product", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteProduct(deleteTarget.id);
      showToast("Product deleted");
      setDeleteTarget(null);
      load();
    } catch (err) {
      showToast(err.friendlyMessage || "Failed to delete product", "error");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="eyebrow">Catalog</p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-ink">Products</h1>
          <p className="mt-1.5 text-sm text-ink/55">Manage your catalog and stock levels.</p>
        </div>
        <button type="button" className="btn-primary" onClick={openAddModal}>
          + Add Product
        </button>
      </div>

      <div className="card">
        <div className="flex items-center justify-between border-b border-border bg-paper/60 px-5 py-4">
          <SearchBar value={search} onChange={setSearch} placeholder="Search by name or SKU…" />
        </div>

        {loading ? (
          <Spinner label="Loading products" />
        ) : (
          <>
            <ProductTable products={products} onEdit={openEditModal} onDelete={setDeleteTarget} />
            <Pagination page={page} pageSize={PAGE_SIZE} total={total} onPageChange={setPage} />
          </>
        )}
      </div>

      <ProductFormModal
        open={modalOpen}
        initialData={editingProduct}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        submitting={submitting}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete product?"
        message={deleteTarget ? `"${deleteTarget.name}" will be permanently removed.` : ""}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
