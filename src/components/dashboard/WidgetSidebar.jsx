import { useDraggable } from '@dnd-kit/core';
import {
  BarChart3, LineChart, PieChart, AreaChart, ScatterChart,
  Table2, Hash, ChevronDown, ChevronRight, GripVertical,
} from 'lucide-react';
import { useState } from 'react';

const WIDGET_GROUPS = [
  {
    label: 'Charts',
    items: [
      { type: 'bar', label: 'Bar Chart', icon: BarChart3 },
      { type: 'line', label: 'Line Chart', icon: LineChart },
      { type: 'pie', label: 'Pie Chart', icon: PieChart },
      { type: 'area', label: 'Area Chart', icon: AreaChart },
      { type: 'scatter', label: 'Scatter Plot', icon: ScatterChart },
    ],
  },
  {
    label: 'Tables',
    items: [
      { type: 'table', label: 'Table', icon: Table2 },
    ],
  },
  {
    label: 'KPIs',
    items: [
      { type: 'kpi', label: 'KPI Value', icon: Hash },
    ],
  },
];

function DraggableItem({ type, label, icon: Icon }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `sidebar-${type}`,
    data: { type, fromSidebar: true },
  });

  const style = transform
    ? { transform: `translate(${transform.x}px, ${transform.y}px)` }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={style}
      className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border border-slate-200 bg-white cursor-grab active:cursor-grabbing hover:border-brand-300 hover:shadow-sm transition-all text-sm ${
        isDragging ? 'opacity-50 shadow-lg' : ''
      }`}
    >
      <GripVertical size={14} className="text-slate-300" />
      <Icon size={16} className="text-slate-500" />
      <span className="text-slate-600">{label}</span>
    </div>
  );
}

export default function WidgetSidebar() {
  const [expanded, setExpanded] = useState({ Charts: true, Tables: true, KPIs: true });

  return (
    <div className="w-[220px] bg-white border-r border-slate-200 flex flex-col flex-shrink-0 h-full overflow-y-auto">
      <div className="px-4 py-3 border-b border-slate-100">
        <h3 className="text-sm font-semibold text-slate-600">Widgets</h3>
        <p className="text-xs text-slate-400 mt-0.5">Drag to add</p>
      </div>

      <div className="p-3 space-y-3">
        {WIDGET_GROUPS.map((group) => (
          <div key={group.label}>
            <button
              onClick={() =>
                setExpanded((prev) => ({ ...prev, [group.label]: !prev[group.label] }))
              }
              className="flex items-center gap-1.5 w-full text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 hover:text-slate-600 transition-colors"
            >
              {expanded[group.label] ? (
                <ChevronDown size={14} />
              ) : (
                <ChevronRight size={14} />
              )}
              {group.label}
            </button>

            {expanded[group.label] && (
              <div className="space-y-1.5 ml-1">
                {group.items.map((item) => (
                  <DraggableItem key={item.type} {...item} />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
