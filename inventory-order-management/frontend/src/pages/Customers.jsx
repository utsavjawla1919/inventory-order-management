import React, { useCallback, useEffect, useState } from "react";
import { fetchCustomers, createCustomer, deleteCustomer } from "../services/customers";
import { useToast } from "../context/ToastContext";
import Spinner from "../components/Spinner";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import CustomerList from "../components/CustomerList";
import CustomerFormModal from "../components/CustomerFormModal";
import ConfirmDialog from "../components/ConfirmDialog";

const PAGE_SIZE = 10;

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { showToast } = useToast();

  const load = useCallback(() => {
    setLoading(true);
    fetchCustomers({ page, page_size: PAGE_SIZE, search: search || undefined })
      .then((res) => {
        setCustomers(res.data.items);
        setTotal(res.data.total);
      })
      .catch((err) => showToast(err.friendlyMessage || "Failed to load customers", "error"))
      .finally(() => setLoading(false));
  }, [page, search, showToast]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    setPage(1);
  }, [search]);

  const handleSubmit = async (data) => {
    setSubmitting(true);
    try {
      await createCustomer(data);
      showToast("Customer added successfully");
      setModalOpen(false);
      load();
    } catch (err) {
      showToast(err.friendlyMessage || "Failed to add customer", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteCustomer(deleteTarget.id);
      showToast("Customer deleted");
      setDeleteTarget(null);
      load();
    } catch (err) {
      showToast(err.friendlyMessage || "Failed to delete customer", "error");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="eyebrow">Contacts</p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-ink">Customers</h1>
          <p className="mt-1.5 text-sm text-ink/55">Manage the people you sell to.</p>
        </div>
        <button type="button" className="btn-primary" onClick={() => setModalOpen(true)}>
          + Add Customer
        </button>
      </div>

      <div className="card">
        <div className="flex items-center justify-between border-b border-border bg-paper/60 px-5 py-4">
          <SearchBar value={search} onChange={setSearch} placeholder="Search by name or email…" />
        </div>

        {loading ? (
          <Spinner label="Loading customers" />
        ) : (
          <>
            <CustomerList customers={customers} onDelete={setDeleteTarget} />
            <Pagination page={page} pageSize={PAGE_SIZE} total={total} onPageChange={setPage} />
          </>
        )}
      </div>

      <CustomerFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        submitting={submitting}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete customer?"
        message={deleteTarget ? `"${deleteTarget.full_name}" will be permanently removed.` : ""}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
