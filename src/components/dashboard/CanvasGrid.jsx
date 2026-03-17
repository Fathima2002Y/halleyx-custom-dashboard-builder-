import { useDroppable } from '@dnd-kit/core';
import {
  SortableContext,
  useSortable,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Settings, Trash2 } from 'lucide-react';
import { useDashboardStore } from '../../store/useDashboardStore';
import WidgetRenderer from './WidgetRenderer';
import { useGridCols } from '../../hooks/useGridCols';

function SortableWidget({ widget, onSettings, onDelete, gridCols }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: widget.id });

  const configuredWidth = widget.config?.width || widget.width || 4;
  const spanCols = Math.min(configuredWidth, gridCols);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    gridColumn: `span ${spanCols}`,
    minHeight: `${(widget.config?.height || widget.height || 4) * 60}px`,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group relative bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition-all ${
        isDragging ? 'opacity-50 shadow-xl z-50' : ''
      }`}
    >
      {/* Drag handle + Title bar */}
      <div
        {...attributes}
        {...listeners}
        className="flex items-center justify-between px-3 py-2 border-b border-slate-100 cursor-grab active:cursor-grabbing bg-slate-50/50"
      >
        <h4 className="text-sm font-medium text-slate-600 truncate">
          {widget.title || 'Untitled'}
        </h4>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => { e.stopPropagation(); onSettings(widget); }}
            onPointerDown={(e) => e.stopPropagation()}
            className="p-1.5 rounded-md hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <Settings size={14} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(widget); }}
            onPointerDown={(e) => e.stopPropagation()}
            className="p-1.5 rounded-md hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Widget content */}
      <div className="p-1" style={{ height: `calc(${(widget.config?.height || widget.height || 4) * 60}px - 40px)` }}>
        <WidgetRenderer config={widget} />
      </div>
    </div>
  );
}

export default function CanvasGrid({ onSettings, onDelete }) {
  const draftWidgets = useDashboardStore((s) => s.draftWidgets);
  const { setNodeRef, isOver } = useDroppable({ id: 'canvas-drop-zone' });
  const gridCols = useGridCols();

  return (
    <div
      ref={setNodeRef}
      className={`flex-1 p-6 overflow-auto transition-colors ${
        isOver ? 'bg-brand-50/30' : ''
      }`}
    >
      {draftWidgets.length === 0 ? (
        <div className="h-full flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-4">
              <Settings size={28} className="text-slate-300" />
            </div>
            <p className="text-slate-400 text-sm">Drag widgets from the sidebar to get started</p>
          </div>
        </div>
      ) : (
        <SortableContext items={draftWidgets.map((w) => w.id)} strategy={rectSortingStrategy}>
          <div className="canvas-grid">
            {draftWidgets.map((widget) => (
              <SortableWidget
                key={widget.id}
                widget={widget}
                onSettings={onSettings}
                onDelete={onDelete}
                gridCols={gridCols}
              />
            ))}
          </div>
        </SortableContext>
      )}

      {/* Drop placeholder */}
      {isOver && draftWidgets.length > 0 && (
        <div className="mt-4 border-2 border-dashed border-brand-300 rounded-xl h-32 flex items-center justify-center text-sm text-brand-400">
          Drop here to add widget
        </div>
      )}
    </div>
  );
}
