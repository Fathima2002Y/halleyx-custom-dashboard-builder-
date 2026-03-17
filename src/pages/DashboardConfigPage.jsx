import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, X, Plus } from 'lucide-react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core';
import { useDashboardStore } from '../store/useDashboardStore';
import { useOrderStore } from '../store/useOrderStore';
import WidgetSidebar from '../components/dashboard/WidgetSidebar';
import CanvasGrid from '../components/dashboard/CanvasGrid';
import WidgetSettingsPanel from '../components/dashboard/WidgetSettingsPanel';
import ConfirmDialog from '../components/shared/ConfirmDialog';
import {
  BarChart3, LineChart, PieChart, AreaChart, ScatterChart,
  Table2, Hash, ChevronDown, ChevronRight,
} from 'lucide-react';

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

export default function DashboardConfigPage() {
  const navigate = useNavigate();
  const {
    fetchLayout, initDraft, saveLayout, addWidget, reorderWidgets, removeWidget,
    draftWidgets, isLoading,
  } = useDashboardStore();
  const { orders, fetchOrders } = useOrderStore();

  const [selectedWidget, setSelectedWidget] = useState(null);
  const [deleteWidget, setDeleteWidget] = useState(null);
  const [discardConfirm, setDiscardConfirm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );

  useEffect(() => {
    const handler = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  const isMobile = windowWidth < 640;
  const isTablet = windowWidth >= 640 && windowWidth < 1024;

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  useEffect(() => {
    fetchLayout().then(() => initDraft());
    if (orders.length === 0) fetchOrders();
  }, []);

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    // From sidebar → canvas
    if (active.data.current?.fromSidebar) {
      const type = active.data.current.type;
      const newId = addWidget(type);
      // Auto-open settings for the new widget
      setTimeout(() => {
        const w = useDashboardStore.getState().draftWidgets.find((w) => w.id === newId);
        if (w) setSelectedWidget(w);
      }, 50);
      return;
    }

    // Reorder within canvas
    if (active.id !== over.id && over.id !== 'canvas-drop-zone') {
      reorderWidgets(active.id, over.id);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    const result = await saveLayout();
    setSaving(false);
    if (result.success) {
      navigate('/dashboard');
    }
  };

  const handleDeleteConfirm = () => {
    if (deleteWidget) {
      removeWidget(deleteWidget.id);
      if (selectedWidget?.id === deleteWidget.id) {
        setSelectedWidget(null);
      }
      setDeleteWidget(null);
    }
  };

  const handleMobileAddWidget = (type) => {
    const newId = addWidget(type);
    setMobileSheetOpen(false);
    setTimeout(() => {
      const w = useDashboardStore.getState().draftWidgets.find((w) => w.id === newId);
      if (w) setSelectedWidget(w);
    }, 50);
  };

  // Keep selectedWidget in sync with draftWidgets
  const activeWidget = selectedWidget
    ? draftWidgets.find((w) => w.id === selectedWidget.id) || null
    : null;

  return (
    <div className="h-full flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between px-3 sm:px-5 py-3 bg-white border-b border-slate-200 flex-shrink-0">
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h2 className="text-base sm:text-lg font-heading font-semibold text-slate-800">
              {isMobile ? 'Configure' : 'Configure Dashboard'}
            </h2>
            {!isMobile && (
              <p className="text-xs text-slate-400">{draftWidgets.length} widget{draftWidgets.length !== 1 ? 's' : ''}</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          {!isMobile && (
            <button
              onClick={() => setDiscardConfirm(true)}
              className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <X size={16} />
              Discard
            </button>
          )}
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-1.5 px-3 sm:px-4 py-2 text-sm font-medium text-white bg-brand-400 rounded-lg hover:bg-brand-500 transition-colors disabled:opacity-50"
          >
            <Save size={16} />
            {saving ? 'Saving...' : isMobile ? 'Save' : 'Save Configuration'}
          </button>
        </div>
      </div>

      {/* Main area */}
      <div className="flex-1 flex overflow-hidden">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          {/* Desktop sidebar (>= 1024px) */}
          {!isMobile && !isTablet && <WidgetSidebar />}

          {/* Tablet sidebar (640-1023px) — slightly narrower */}
          {isTablet && (
            <div className="w-[180px] bg-white border-r border-slate-200 flex flex-col flex-shrink-0 h-full overflow-y-auto">
              <div className="px-3 py-3 border-b border-slate-100">
                <h3 className="text-sm font-semibold text-slate-600">Widgets</h3>
                <p className="text-xs text-slate-400 mt-0.5">Drag to add</p>
              </div>
              <div className="p-2 space-y-2">
                {WIDGET_GROUPS.map((group) => (
                  <div key={group.label}>
                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5 px-1">
                      {group.label}
                    </p>
                    <div className="space-y-1">
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.type}
                            onClick={() => handleMobileAddWidget(item.type)}
                            className="flex items-center gap-2 w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white hover:border-brand-300 hover:shadow-sm transition-all text-xs"
                          >
                            <Icon size={14} className="text-slate-500" />
                            <span className="text-slate-600 truncate">{item.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <CanvasGrid
            onSettings={(w) => setSelectedWidget(w)}
            onDelete={(w) => setDeleteWidget(w)}
          />
        </DndContext>

        {activeWidget && (
          <WidgetSettingsPanel
            widget={activeWidget}
            onClose={() => setSelectedWidget(null)}
          />
        )}
      </div>

      {/* Mobile: floating "+ Add Widget" button */}
      {isMobile && (
        <button
          onClick={() => setMobileSheetOpen(true)}
          style={{
            position: 'fixed',
            bottom: 80,
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#54bd95',
            color: 'white',
            borderRadius: 24,
            padding: '10px 24px',
            fontWeight: 600,
            fontSize: 14,
            zIndex: 30,
            boxShadow: '0 4px 14px rgba(84,189,149,0.4)',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <Plus size={16} />
          Add Widget
        </button>
      )}

      {/* Mobile: bottom-sheet widget picker */}
      {isMobile && mobileSheetOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/40 z-[35]"
            onClick={() => setMobileSheetOpen(false)}
          />
          <div
            className="fixed bottom-0 left-0 right-0 bg-white z-[45] rounded-t-2xl shadow-xl"
            style={{ maxHeight: '70vh', overflowY: 'auto', animation: 'slideUpPanel 0.28s ease forwards' }}
          >
            <div className="flex justify-center pt-2">
              <div style={{ width: 40, height: 4, background: '#cbd5e1', borderRadius: 2, margin: '8px auto' }} />
            </div>
            <div className="px-5 pb-2">
              <h3 className="text-sm font-semibold text-slate-700">Add Widget</h3>
            </div>
            <div className="px-5 pb-6 space-y-4">
              {WIDGET_GROUPS.map((group) => (
                <div key={group.label}>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    {group.label}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.type}
                          onClick={() => handleMobileAddWidget(item.type)}
                          className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-slate-200 bg-white hover:border-brand-300 hover:shadow-sm transition-all text-sm"
                        >
                          <Icon size={16} className="text-slate-500" />
                          <span className="text-slate-600">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Delete confirmation */}
      <ConfirmDialog
        open={!!deleteWidget}
        title="Delete Widget"
        message={`Are you sure you want to remove "${deleteWidget?.title || 'this widget'}"?`}
        confirmText="Delete"
        danger
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteWidget(null)}
      />

      {/* Discard confirmation */}
      <ConfirmDialog
        open={discardConfirm}
        title="Discard Changes"
        message="Are you sure you want to discard all unsaved changes?"
        confirmText="Discard"
        danger
        onConfirm={() => navigate('/dashboard')}
        onCancel={() => setDiscardConfirm(false)}
      />
    </div>
  );
}
