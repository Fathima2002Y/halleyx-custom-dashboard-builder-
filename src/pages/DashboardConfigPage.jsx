import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, X } from 'lucide-react';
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

  // Keep selectedWidget in sync with draftWidgets
  const activeWidget = selectedWidget
    ? draftWidgets.find((w) => w.id === selectedWidget.id) || null
    : null;

  return (
    <div className="h-full flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 py-3 bg-white border-b border-slate-200 flex-shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
          <h2 className="text-lg font-heading font-semibold text-slate-800">Configure Dashboard</h2>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDiscardConfirm(true)}
            className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
          >
            <X size={16} />
            Discard
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-brand-400 rounded-lg hover:bg-brand-500 transition-colors disabled:opacity-50"
          >
            <Save size={16} />
            {saving ? 'Saving...' : 'Save Configuration'}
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
          <WidgetSidebar />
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
