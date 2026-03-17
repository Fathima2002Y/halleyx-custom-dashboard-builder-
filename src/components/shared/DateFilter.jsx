import { Calendar } from 'lucide-react';
import { useDashboardStore } from '../../store/useDashboardStore';

const DATE_OPTIONS = [
  { value: 'all', label: 'All time' },
  { value: 'today', label: 'Today' },
  { value: '7days', label: 'Last 7 Days' },
  { value: '30days', label: 'Last 30 Days' },
  { value: '90days', label: 'Last 90 Days' },
];

export default function DateFilter() {
  const dateFilter = useDashboardStore((s) => s.dateFilter);
  const setDateFilter = useDashboardStore((s) => s.setDateFilter);

  return (
    <div className="flex items-center gap-2">
      <Calendar size={16} className="text-slate-400" />
      <span className="text-sm text-slate-500 hidden sm:inline">Show data for:</span>
      <select
        value={dateFilter}
        onChange={(e) => setDateFilter(e.target.value)}
        className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-400/30 focus:border-brand-400 transition-all cursor-pointer"
      >
        {DATE_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
