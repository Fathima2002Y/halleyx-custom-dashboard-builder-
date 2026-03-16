import KPIWidget from './widgets/KPIWidget';
import ChartWidget from './widgets/ChartWidget';
import PieWidget from './widgets/PieWidget';
import TableWidget from './widgets/TableWidget';

export default function WidgetRenderer({ config }) {
  switch (config.type) {
    case 'kpi':
      return <KPIWidget config={config} />;
    case 'bar':
    case 'line':
    case 'area':
    case 'scatter':
      return <ChartWidget config={config} />;
    case 'pie':
      return <PieWidget config={config} />;
    case 'table':
      return <TableWidget config={config} />;
    default:
      return (
        <div className="h-full flex items-center justify-center text-sm text-slate-400">
          Unknown widget type: {config.type}
        </div>
      );
  }
}
