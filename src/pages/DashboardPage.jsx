import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, LayoutGrid } from 'lucide-react';
import { useDashboardStore } from '../store/useDashboardStore';
import { useOrderStore } from '../store/useOrderStore';
import WidgetRenderer from '../components/dashboard/WidgetRenderer';
import DateFilter from '../components/shared/DateFilter';
import LoadingSpinner from '../components/shared/LoadingSpinner';
import EmptyState from '../components/shared/EmptyState';
import { useGridCols } from '../hooks/useGridCols';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { widgets, isLoading, fetchLayout } = useDashboardStore();
  const { orders, fetchOrders } = useOrderStore();
  const gridCols = useGridCols();

  useEffect(() => {
    fetchLayout();
    if (orders.length === 0) fetchOrders();
  }, [fetchLayout, fetchOrders, orders.length]);

  if (isLoading) return <LoadingSpinner message="Loading dashboard..." />;

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Top bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-heading font-bold text-slate-800">Dashboard</h1>
          <p className="text-sm text-slate-400 mt-1">Overview of your business metrics</p>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <DateFilter />
          <button
            onClick={() => navigate('/dashboard/configure')}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-brand-400 text-white text-sm font-medium rounded-lg hover:bg-brand-500 transition-colors shadow-sm shadow-brand-400/25 w-full sm:w-auto"
          >
            <Settings size={16} />
            Configure Dashboard
          </button>
        </div>
      </div>

      {/* Widgets grid */}
      {widgets.length === 0 ? (
        <EmptyState
          icon={LayoutGrid}
          title="No dashboard configured"
          description="Set up your dashboard by adding widgets and configuring their data sources."
          action={
            <button
              onClick={() => navigate('/dashboard/configure')}
              className="flex items-center gap-2 px-4 py-2.5 bg-brand-400 text-white text-sm font-medium rounded-lg hover:bg-brand-500 transition-colors"
            >
              <Settings size={16} /> Configure Dashboard
            </button>
          }
        />
      ) : (
        <div className="canvas-grid">
          {widgets.map((widget) => {
            const configuredWidth = widget.config?.width || widget.width || 4;
            const spanCols = Math.min(configuredWidth, gridCols);
            return (
              <div
                key={widget.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow"
                style={{
                  gridColumn: `span ${spanCols}`,
                  minHeight: `${(widget.config?.height || widget.height || 4) * 60}px`,
                }}
              >
                <div className="px-3 py-2 border-b border-slate-100 bg-slate-50/50">
                  <h4 className="text-sm font-medium text-slate-600 truncate">
                    {widget.title || 'Untitled'}
                  </h4>
                </div>
                <div style={{ height: `calc(${(widget.config?.height || widget.height || 4) * 60}px - 40px)` }}>
                  <WidgetRenderer config={widget} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
