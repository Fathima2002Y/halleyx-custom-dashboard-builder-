import { useMemo } from 'react';
import { TrendingUp, TrendingDown, Hash } from 'lucide-react';
import { useOrderStore } from '../../../store/useOrderStore';
import { useDashboardStore } from '../../../store/useDashboardStore';
import { aggregate, formatValue, filterOrdersByDate } from '../../../utils/aggregations';

export default function KPIWidget({ config }) {
  const orders = useOrderStore((s) => s.orders);
  const dateFilter = useDashboardStore((s) => s.dateFilter);

  const { value, displayValue } = useMemo(() => {
    const filtered = filterOrdersByDate(orders, dateFilter);
    const val = aggregate(filtered, config.metric, config.aggregation);
    const display = formatValue(val, config.dataFormat, config.decimalPrecision);
    return { value: val, displayValue: display };
  }, [orders, dateFilter, config.metric, config.aggregation, config.dataFormat, config.decimalPrecision]);

  return (
    <div className="h-full flex flex-col items-center justify-center p-4">
      <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center mb-3">
        <Hash size={20} className="text-brand-400" />
      </div>
      <p className="text-3xl font-bold text-slate-800 font-heading">{displayValue}</p>
      <p className="text-xs text-slate-400 mt-1.5 text-center">
        {config.metric || 'No metric selected'}
      </p>
      <p className="text-[10px] text-slate-300 mt-0.5 uppercase tracking-wider">
        {config.aggregation}
      </p>
    </div>
  );
}
