import { useMemo } from 'react';
import {
  DollarSign, Hash, User, Mail, Phone,
  Package, Activity, UserCheck, Calendar,
  MapPin, TrendingUp, Fingerprint,
} from 'lucide-react';
import { useOrderStore } from '../../../store/useOrderStore';
import { useDashboardStore } from '../../../store/useDashboardStore';
import { aggregate, formatValue, filterOrdersByDate } from '../../../utils/aggregations';

const METRIC_ICON_MAP = {
  'Total amount': DollarSign,
  'Unit price': DollarSign,
  totalAmount: DollarSign,
  unitPrice: DollarSign,
  Quantity: Hash,
  quantity: Hash,
  'Customer name': User,
  customerName: User,
  'Email id': Mail,
  email: Mail,
  'Customer ID': Fingerprint,
  customerId: Fingerprint,
  Address: MapPin,
  address: MapPin,
  'Order date': Calendar,
  orderDate: Calendar,
  Product: Package,
  product: Package,
  Status: Activity,
  status: Activity,
  'Created by': UserCheck,
  createdBy: UserCheck,
};

function getKPIIcon(metric, aggregation) {
  if (aggregation === 'Count') return Hash;
  return METRIC_ICON_MAP[metric] || TrendingUp;
}

export default function KPIWidget({ config }) {
  const orders = useOrderStore((s) => s.orders);
  const dateFilter = useDashboardStore((s) => s.dateFilter);

  const { value, displayValue } = useMemo(() => {
    const filtered = filterOrdersByDate(orders, dateFilter);
    const val = aggregate(filtered, config.metric, config.aggregation);
    const display = formatValue(val, config.dataFormat, config.decimalPrecision);
    return { value: val, displayValue: display };
  }, [orders, dateFilter, config.metric, config.aggregation, config.dataFormat, config.decimalPrecision]);

  const IconComponent = getKPIIcon(config.metric, config.aggregation);

  return (
    <div className="h-full flex flex-col items-center justify-center p-4">
      <div
        style={{
          background: 'linear-gradient(135deg, #54bd95, #16a360)',
          borderRadius: 10,
          width: 36,
          height: 36,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 12,
        }}
      >
        <IconComponent size={18} color="white" />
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
