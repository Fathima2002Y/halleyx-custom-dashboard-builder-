import { useEffect, useState, useMemo } from 'react';
import { Plus, Search, Package, Clock, Loader, CheckCircle } from 'lucide-react';
import { useOrderStore } from '../store/useOrderStore';
import OrdersTable from '../components/orders/OrdersTable';
import CreateOrderModal from '../components/orders/CreateOrderModal';
import ConfirmDialog from '../components/shared/ConfirmDialog';
import LoadingSpinner from '../components/shared/LoadingSpinner';
import EmptyState from '../components/shared/EmptyState';

export default function OrdersPage() {
  const { orders, isLoading, error, fetchOrders, deleteOrder } = useOrderStore();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);
  const [deletingOrder, setDeletingOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const filteredOrders = useMemo(() => {
    if (!search.trim()) return orders;
    const q = search.toLowerCase();
    return orders.filter(
      (o) =>
        `${o.first_name} ${o.last_name}`.toLowerCase().includes(q) ||
        o.product?.toLowerCase().includes(q) ||
        o.status?.toLowerCase().includes(q) ||
        o.order_id?.toLowerCase().includes(q)
    );
  }, [orders, search]);

  const stats = useMemo(() => ({
    total: orders.length,
    pending: orders.filter((o) => o.status === 'Pending').length,
    inProgress: orders.filter((o) => o.status === 'In progress').length,
    completed: orders.filter((o) => o.status === 'Completed').length,
  }), [orders]);

  const handleEdit = (order) => {
    setEditingOrder(order);
    setModalOpen(true);
  };

  const handleDelete = async () => {
    if (deletingOrder) {
      await deleteOrder(deletingOrder.id);
      setDeletingOrder(null);
    }
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingOrder(null);
  };

  const statCards = [
    { label: 'Total Orders', value: stats.total, icon: Package, color: 'bg-brand-50 text-brand-400' },
    { label: 'Pending', value: stats.pending, icon: Clock, color: 'bg-amber-50 text-amber-500' },
    { label: 'In progress', value: stats.inProgress, icon: Loader, color: 'bg-blue-50 text-blue-500' },
    { label: 'Completed', value: stats.completed, icon: CheckCircle, color: 'bg-emerald-50 text-emerald-500' },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-heading font-bold text-slate-800">Customer Orders</h1>
          <p className="text-sm text-slate-400 mt-1">Manage and track all customer orders</p>
        </div>
        <button
          onClick={() => { setEditingOrder(null); setModalOpen(true); }}
          className="flex items-center gap-2 px-4 py-2.5 bg-brand-400 text-white text-sm font-medium rounded-lg hover:bg-brand-500 transition-colors shadow-sm shadow-brand-400/25 w-full sm:w-auto justify-center"
        >
          <Plus size={18} />
          Create Order
        </button>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="mb-5 p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg flex items-center justify-between">
          <span><strong>Connection Error:</strong> {error}. Make sure your <code className="bg-red-100 px-1 rounded">.env</code> file has valid <code className="bg-red-100 px-1 rounded">VITE_SUPABASE_URL</code> and <code className="bg-red-100 px-1 rounded">VITE_SUPABASE_ANON_KEY</code>.</span>
          <button onClick={fetchOrders} className="ml-3 text-xs font-medium text-red-600 hover:text-red-800 underline whitespace-nowrap">Retry</button>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-5 mb-6">
        {statCards.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-4 hover:shadow-md transition-shadow"
          >
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
              <Icon size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800">{value}</p>
              <p className="text-xs text-slate-400">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search by name, product, or status..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:max-w-xs pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-brand-400/30 focus:border-brand-400 transition-all"
        />
      </div>

      {/* Content */}
      {isLoading && orders.length === 0 ? (
        <LoadingSpinner message="Fetching orders..." />
      ) : orders.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No orders yet"
          description="Create your first order to get started."
          action={
            <button
              onClick={() => setModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-brand-400 text-white text-sm font-medium rounded-lg hover:bg-brand-500 transition-colors"
            >
              <Plus size={16} /> Create Order
            </button>
          }
        />
      ) : (
        <OrdersTable
          orders={filteredOrders}
          onEdit={handleEdit}
          onDelete={(order) => setDeletingOrder(order)}
        />
      )}

      {/* Create / Edit Modal */}
      {modalOpen && (
        <CreateOrderModal
          key={editingOrder?.id || 'new'}
          open={modalOpen}
          onClose={handleCloseModal}
          editData={editingOrder}
        />
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={!!deletingOrder}
        title="Delete Order"
        message={`Are you sure you want to delete order ${deletingOrder?.order_id}? This action cannot be undone.`}
        confirmText="Delete"
        danger
        onConfirm={handleDelete}
        onCancel={() => setDeletingOrder(null)}
      />
    </div>
  );
}
