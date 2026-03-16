import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useOrderStore } from '../../../store/useOrderStore';
import { useDashboardStore } from '../../../store/useDashboardStore';
import {
  getFieldValue,
  filterOrdersByDate,
  applyTableFilters,
  sortOrders,
} from '../../../utils/aggregations';

export default function TableWidget({ config }) {
  const orders = useOrderStore((s) => s.orders);
  const dateFilter = useDashboardStore((s) => s.dateFilter);
  const [page, setPage] = useState(0);

  const processedData = useMemo(() => {
    let result = filterOrdersByDate(orders, dateFilter);
    if (config.applyFilter && config.filters?.length > 0) {
      result = applyTableFilters(result, config.filters);
    }
    result = sortOrders(result, config.sortBy);
    return result;
  }, [orders, dateFilter, config.applyFilter, config.filters, config.sortBy]);

  const pageSize = config.pagination || 10;
  const totalPages = Math.ceil(processedData.length / pageSize);
  const pageData = processedData.slice(page * pageSize, (page + 1) * pageSize);
  const columns = config.columns || [];

  const fontSize = config.fontSize || 14;
  const headerBg = config.headerBackground || '#54bd95';

  if (columns.length === 0) {
    return (
      <div className="h-full flex items-center justify-center text-sm text-slate-400">
        Select columns to display
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <div className="flex-1 overflow-auto">
        <table className="w-full" style={{ fontSize: `${fontSize}px` }}>
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col}
                  className="text-left px-3 py-2 font-medium text-white sticky top-0"
                  style={{ backgroundColor: headerBg }}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {pageData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="text-center py-8 text-slate-400 text-sm">
                  No data found
                </td>
              </tr>
            ) : (
              pageData.map((order, i) => (
                <tr key={order.id || i} className="hover:bg-slate-50/50 transition-colors">
                  {columns.map((col) => (
                    <td key={col} className="px-3 py-2 text-slate-600">
                      {getFieldValue(order, col)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-3 py-2 border-t border-slate-100 bg-slate-50/50">
          <span className="text-xs text-slate-400">
            Page {page + 1} of {totalPages}
          </span>
          <div className="flex gap-1">
            <button
              onClick={() => setPage(Math.max(0, page - 1))}
              disabled={page === 0}
              className="p-1 rounded hover:bg-slate-200 disabled:opacity-30 text-slate-500"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
              disabled={page >= totalPages - 1}
              className="p-1 rounded hover:bg-slate-200 disabled:opacity-30 text-slate-500"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
