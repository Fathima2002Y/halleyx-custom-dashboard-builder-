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

function applyJitter(data) {
  const xCount = {};
  return data.map((point) => {
    const key = String(point.x);
    xCount[key] = (xCount[key] || 0) + 1;
    const offset = (xCount[key] - 1) * 5;
    return { ...point, x: Number(point.x) + offset };
  });
}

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

  const tickFormatter = (val) =>
    typeof val === 'string' && val.length > 14
      ? val.slice(0, 14) + '…'
      : val;

  const xAxisProps = {
    dataKey: 'name',
    tick: { fontSize: 10, fill: '#94a3b8' },
    axisLine: false,
    tickLine: false,
    interval: 0,
    angle: -35,
    textAnchor: 'end',
    height: 70,
    tickFormatter,
  };

  const yAxisProps = {
    tick: { fontSize: 11 },
    stroke: '#94a3b8',
  };

  const tooltipStyle = {
    backgroundColor: '#fff',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    fontSize: '12px',
  };

  const chartMargin = { top: 25, right: 20, left: 20, bottom: 70 };

  const renderChart = () => {
    switch (config.type) {
      case 'bar':
        return (
          <BarChart data={data} margin={chartMargin}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis {...xAxisProps} />
            <YAxis {...yAxisProps} />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="value" fill={color} radius={[4, 4, 0, 0]}>
              {config.showDataLabel && <LabelList dataKey="value" position="top" fontSize={10} />}
            </Bar>
          </BarChart>
        );

      case 'line':
        return (
          <LineChart data={data} margin={chartMargin}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis {...xAxisProps} />
            <YAxis {...yAxisProps} />
            <Tooltip contentStyle={tooltipStyle} />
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
          <AreaChart data={data} margin={chartMargin}>
            <defs>
              <linearGradient id={`grad-${config.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                <stop offset="95%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis {...xAxisProps} />
            <YAxis {...yAxisProps} />
            <Tooltip contentStyle={tooltipStyle} />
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

      case 'scatter': {
        const jitteredData = applyJitter(data);
        return (
          <ScatterChart data={jitteredData} margin={chartMargin}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis {...xAxisProps} name="X" />
            <YAxis dataKey="value" tick={{ fontSize: 11 }} stroke="#94a3b8" name="Y" />
            <Tooltip contentStyle={tooltipStyle} />
            <Scatter data={jitteredData} fill={color} opacity={0.8}>
              {jitteredData.map((_, i) => (
                <Cell key={i} fill={color} r={5} />
              ))}
            </Scatter>
          </ScatterChart>
        );
      }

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
