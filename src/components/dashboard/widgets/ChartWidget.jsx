import { useMemo } from 'react';
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area,
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell, Label as RechartsLabel,
  LabelList,
} from 'recharts';
import { useOrderStore } from '../../../store/useOrderStore';
import { useDashboardStore } from '../../../store/useDashboardStore';
import { groupAndSum, filterOrdersByDate } from '../../../utils/aggregations';

export default function ChartWidget({ config }) {
  const orders = useOrderStore((s) => s.orders);
  const dateFilter = useDashboardStore((s) => s.dateFilter);

  const data = useMemo(() => {
    const filtered = filterOrdersByDate(orders, dateFilter);
    if (!config.xAxis || !config.yAxis) return [];
    return groupAndSum(filtered, config.xAxis, config.yAxis);
  }, [orders, dateFilter, config.xAxis, config.yAxis]);

  const color = config.chartColor || '#54bd95';

  if (data.length === 0) {
    return (
      <div className="h-full flex items-center justify-center text-sm text-slate-400">
        No data available
      </div>
    );
  }

  const renderChart = () => {
    const commonProps = {
      data,
      margin: { top: 10, right: 20, left: 10, bottom: 20 },
    };

    switch (config.type) {
      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#94a3b8" />
            <YAxis tick={{ fontSize: 11 }} stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                fontSize: '12px',
              }}
            />
            <Bar dataKey="value" fill={color} radius={[4, 4, 0, 0]}>
              {config.showDataLabel && <LabelList dataKey="value" position="top" fontSize={10} />}
            </Bar>
          </BarChart>
        );

      case 'line':
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#94a3b8" />
            <YAxis tick={{ fontSize: 11 }} stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                fontSize: '12px',
              }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={2}
              dot={{ fill: color, r: 4 }}
              activeDot={{ r: 6 }}
            >
              {config.showDataLabel && <LabelList dataKey="value" position="top" fontSize={10} />}
            </Line>
          </LineChart>
        );

      case 'area':
        return (
          <AreaChart {...commonProps}>
            <defs>
              <linearGradient id={`grad-${config.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                <stop offset="95%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#94a3b8" />
            <YAxis tick={{ fontSize: 11 }} stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                fontSize: '12px',
              }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={2}
              fill={`url(#grad-${config.id})`}
            >
              {config.showDataLabel && <LabelList dataKey="value" position="top" fontSize={10} />}
            </Area>
          </AreaChart>
        );

      case 'scatter':
        return (
          <ScatterChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#94a3b8" name="X" />
            <YAxis dataKey="value" tick={{ fontSize: 11 }} stroke="#94a3b8" name="Y" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                fontSize: '12px',
              }}
            />
            <Scatter data={data} fill={color}>
              {data.map((_, i) => (
                <Cell key={i} fill={color} />
              ))}
            </Scatter>
          </ScatterChart>
        );

      default:
        return null;
    }
  };

  return (
    <div className="h-full w-full p-2">
      <ResponsiveContainer width="100%" height="100%">
        {renderChart()}
      </ResponsiveContainer>
    </div>
  );
}
