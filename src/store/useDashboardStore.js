import { create } from 'zustand';
import { supabase } from '../lib/supabase';

const defaultWidget = (type) => {
  const base = {
    id: crypto.randomUUID(),
    type,
    title: 'Untitled',
    description: '',
  };

  switch (type) {
    case 'kpi':
      return {
        ...base,
        width: 2,
        height: 2,
        metric: '',
        aggregation: 'Count',
        dataFormat: 'Number',
        decimalPrecision: 0,
      };
    case 'bar':
    case 'line':
    case 'area':
    case 'scatter':
      return {
        ...base,
        width: 5,
        height: 5,
        xAxis: '',
        yAxis: '',
        chartColor: '#54bd95',
        showDataLabel: false,
      };
    case 'pie':
      return {
        ...base,
        width: 4,
        height: 4,
        chartData: '',
        showLegend: true,
      };
    case 'table':
      return {
        ...base,
        width: 4,
        height: 4,
        columns: [],
        sortBy: '',
        pagination: 10,
        applyFilter: false,
        filters: [],
        fontSize: 14,
        headerBackground: '#54bd95',
      };
    default:
      return { ...base, width: 4, height: 4 };
  }
};

export const useDashboardStore = create((set, get) => ({
  widgets: [],
  draftWidgets: [],
  dateFilter: 'all',
  isLoading: false,
  error: null,

  setDateFilter: (filter) => set({ dateFilter: filter }),

  fetchLayout: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('dashboard_layouts')
        .select('*')
        .order('saved_at', { ascending: false })
        .limit(1)
        .single();
      if (error && error.code !== 'PGRST116') throw error;
      const layout = data?.layout || [];
      set({ widgets: layout, draftWidgets: layout, isLoading: false });
    } catch (err) {
      set({ error: err.message, isLoading: false });
    }
  },

  saveLayout: async () => {
    set({ isLoading: true, error: null });
    try {
      const { draftWidgets } = get();
      // Upsert: delete all then insert fresh
      await supabase.from('dashboard_layouts').delete().neq('id', '00000000-0000-0000-0000-000000000000');
      const { error } = await supabase
        .from('dashboard_layouts')
        .insert([{ layout: draftWidgets }]);
      if (error) throw error;
      set({ widgets: draftWidgets, isLoading: false });
      return { success: true };
    } catch (err) {
      set({ error: err.message, isLoading: false });
      return { success: false, error: err.message };
    }
  },

  initDraft: () => {
    const { widgets } = get();
    set({ draftWidgets: [...widgets] });
  },

  addWidget: (type) => {
    const widget = defaultWidget(type);
    set((state) => ({ draftWidgets: [...state.draftWidgets, widget] }));
    return widget.id;
  },

  updateWidgetConfig: (id, updates) => {
    set((state) => ({
      draftWidgets: state.draftWidgets.map((w) =>
        w.id === id ? { ...w, ...updates } : w
      ),
    }));
  },

  removeWidget: (id) => {
    set((state) => ({
      draftWidgets: state.draftWidgets.filter((w) => w.id !== id),
    }));
  },

  reorderWidgets: (activeId, overId) => {
    set((state) => {
      const items = [...state.draftWidgets];
      const oldIndex = items.findIndex((w) => w.id === activeId);
      const newIndex = items.findIndex((w) => w.id === overId);
      if (oldIndex === -1 || newIndex === -1) return state;
      const [moved] = items.splice(oldIndex, 1);
      items.splice(newIndex, 0, moved);
      return { draftWidgets: items };
    });
  },
}));
