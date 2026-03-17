import { X, Plus, Trash2 } from 'lucide-react';
import { useDashboardStore } from '../../store/useDashboardStore';
import ColorPicker from '../shared/ColorPicker';
import { isNumericField } from '../../utils/aggregations';

const TYPE_LABELS = {
  kpi: 'KPI Value',
  bar: 'Bar Chart',
  line: 'Line Chart',
  area: 'Area Chart',
  scatter: 'Scatter Plot',
  pie: 'Pie Chart',
  table: 'Table',
};

const METRIC_OPTIONS = [
  'Customer ID', 'Customer name', 'Email id', 'Address', 'Order date',
  'Product', 'Created by', 'Status', 'Total amount', 'Unit price', 'Quantity',
];

const AXIS_OPTIONS = [
  'Product', 'Quantity', 'Unit price', 'Total amount', 'Status', 'Created by', 'Duration',
];

const PIE_DATA_OPTIONS = [
  'Product', 'Quantity', 'Unit price', 'Total amount', 'Status', 'Created by',
];

const TABLE_COLUMN_OPTIONS = [
  'Customer ID', 'Customer name', 'Email id', 'Phone number', 'Address',
  'Order ID', 'Order date', 'Product', 'Quantity', 'Unit price', 'Total amount',
  'Status', 'Created by',
];

const FILTER_FIELDS = TABLE_COLUMN_OPTIONS;
const FILTER_OPERATORS = ['contains', 'equals', 'starts with'];

export default function WidgetSettingsPanel({ widget, onClose }) {
  const updateWidgetConfig = useDashboardStore((s) => s.updateWidgetConfig);

  if (!widget) return null;

  const update = (key, value) => updateWidgetConfig(widget.id, { [key]: value });

  const inputClass =
    'w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-brand-400/30 focus:border-brand-400 transition-all';

  const labelClass = 'block text-sm font-medium text-slate-600 mb-1';

  return (
    <div className="side-panel w-full sm:w-[380px] bg-white border-l border-slate-200 flex flex-col flex-shrink-0 h-full overflow-y-auto fixed sm:relative top-0 right-0 bottom-0 z-50 sm:z-auto">
      {/* Mobile drag handle */}
      <div className="sm:hidden flex justify-center pt-2">
        <div style={{ width: 40, height: 4, background: '#cbd5e1', borderRadius: 2, margin: '8px auto' }} />
      </div>

      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <h3 className="text-sm font-semibold text-slate-700">Widget Settings</h3>
        <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
          <X size={18} />
        </button>
      </div>

      <div className="p-5 space-y-5">
        {/* General */}
        <section>
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">General</h4>
          <div className="space-y-3">
            <div>
              <label className={labelClass}>Widget title *</label>
              <input
                value={widget.title || ''}
                onChange={(e) => update('title', e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Widget type</label>
              <input
                value={TYPE_LABELS[widget.type] || widget.type}
                readOnly
                className={`${inputClass} bg-slate-50 text-slate-400 cursor-not-allowed`}
              />
            </div>
            <div>
              <label className={labelClass}>Description</label>
              <textarea
                value={widget.description || ''}
                onChange={(e) => update('description', e.target.value)}
                rows={2}
                className={inputClass}
              />
            </div>
          </div>
        </section>

        {/* Size */}
        <section>
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Size</h4>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Width (Columns) *</label>
              <input
                type="number"
                min={1}
                max={12}
                value={widget.width || 4}
                onChange={(e) => update('width', Math.max(1, parseInt(e.target.value) || 1))}
                className={inputClass}
              />
              <p className="text-xs text-slate-400 mt-1">Enter 1–12. Widgets auto-reflow on smaller screens.</p>
            </div>
            <div>
              <label className={labelClass}>Height (Rows) *</label>
              <input
                type="number"
                min={1}
                value={widget.height || 4}
                onChange={(e) => update('height', Math.max(1, parseInt(e.target.value) || 1))}
                className={inputClass}
              />
            </div>
          </div>
        </section>

        {/* KPI Settings */}
        {widget.type === 'kpi' && (
          <section>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Data Settings</h4>
            <div className="space-y-3">
              <div>
                <label className={labelClass}>Select metric *</label>
                <select
                  value={widget.metric || ''}
                  onChange={(e) => update('metric', e.target.value)}
                  className={inputClass}
                >
                  <option value="">Select metric</option>
                  {METRIC_OPTIONS.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass}>Aggregation *</label>
                <select
                  value={widget.aggregation || 'Count'}
                  onChange={(e) => update('aggregation', e.target.value)}
                  className={inputClass}
                  disabled={widget.metric && !isNumericField(widget.metric) && widget.aggregation !== 'Count'}
                >
                  <option value="Count">Count</option>
                  {isNumericField(widget.metric) && (
                    <>
                      <option value="Sum">Sum</option>
                      <option value="Average">Average</option>
                    </>
                  )}
                </select>
              </div>
              <div>
                <label className={labelClass}>Data format</label>
                <select
                  value={widget.dataFormat || 'Number'}
                  onChange={(e) => update('dataFormat', e.target.value)}
                  className={inputClass}
                >
                  <option value="Number">Number</option>
                  <option value="Currency">Currency</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Decimal Precision</label>
                <input
                  type="number"
                  min={0}
                  value={widget.decimalPrecision ?? 0}
                  onChange={(e) => update('decimalPrecision', Math.max(0, parseInt(e.target.value) || 0))}
                  className={inputClass}
                />
              </div>
            </div>
          </section>
        )}

        {/* Chart Settings (Bar/Line/Area/Scatter) */}
        {['bar', 'line', 'area', 'scatter'].includes(widget.type) && (
          <>
            <section>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Data Settings</h4>
              <div className="space-y-3">
                <div>
                  <label className={labelClass}>Choose X-Axis data *</label>
                  <select
                    value={widget.xAxis || ''}
                    onChange={(e) => update('xAxis', e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select X-Axis</option>
                    {AXIS_OPTIONS.map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Choose Y-Axis data *</label>
                  <select
                    value={widget.yAxis || ''}
                    onChange={(e) => update('yAxis', e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select Y-Axis</option>
                    {AXIS_OPTIONS.map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </div>
              </div>
            </section>
            <section>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Styling</h4>
              <div className="space-y-3">
                <div>
                  <label className={labelClass}>Chart color</label>
                  <ColorPicker
                    value={widget.chartColor || '#54bd95'}
                    onChange={(c) => update('chartColor', c)}
                  />
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={widget.showDataLabel || false}
                    onChange={(e) => update('showDataLabel', e.target.checked)}
                    className="rounded border-slate-300 text-brand-400 focus:ring-brand-400"
                  />
                  <span className="text-sm text-slate-600">Show data label</span>
                </label>
              </div>
            </section>
          </>
        )}

        {/* Pie Chart Settings */}
        {widget.type === 'pie' && (
          <section>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Data Settings</h4>
            <div className="space-y-3">
              <div>
                <label className={labelClass}>Choose chart data *</label>
                <select
                  value={widget.chartData || ''}
                  onChange={(e) => update('chartData', e.target.value)}
                  className={inputClass}
                >
                  <option value="">Select data field</option>
                  {PIE_DATA_OPTIONS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={widget.showLegend ?? true}
                  onChange={(e) => update('showLegend', e.target.checked)}
                  className="rounded border-slate-300 text-brand-400 focus:ring-brand-400"
                />
                <span className="text-sm text-slate-600">Show legend</span>
              </label>
            </div>
          </section>
        )}

        {/* Table Settings */}
        {widget.type === 'table' && (
          <>
            <section>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Data Settings</h4>
              <div className="space-y-3">
                <div>
                  <label className={labelClass}>Choose columns *</label>
                  <div className="flex flex-wrap gap-1.5 p-2 border border-slate-200 rounded-lg min-h-[40px]">
                    {TABLE_COLUMN_OPTIONS.map((col) => {
                      const selected = (widget.columns || []).includes(col);
                      return (
                        <button
                          key={col}
                          type="button"
                          onClick={() => {
                            const current = widget.columns || [];
                            const next = selected
                              ? current.filter((c) => c !== col)
                              : [...current, col];
                            update('columns', next);
                          }}
                          className={`px-2 py-0.5 text-xs rounded-full border transition-colors ${
                            selected
                              ? 'bg-brand-50 border-brand-300 text-brand-600'
                              : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                          }`}
                        >
                          {col}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Sort by</label>
                  <select
                    value={widget.sortBy || ''}
                    onChange={(e) => update('sortBy', e.target.value)}
                    className={inputClass}
                  >
                    <option value="">None</option>
                    <option value="Ascending">Ascending</option>
                    <option value="Descending">Descending</option>
                    <option value="Order date">Order date</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Pagination</label>
                  <select
                    value={widget.pagination || 10}
                    onChange={(e) => update('pagination', parseInt(e.target.value))}
                    className={inputClass}
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={15}>15</option>
                  </select>
                </div>

                {/* Filter builder */}
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={widget.applyFilter || false}
                    onChange={(e) => update('applyFilter', e.target.checked)}
                    className="rounded border-slate-300 text-brand-400 focus:ring-brand-400"
                  />
                  <span className="text-sm text-slate-600">Apply filter</span>
                </label>

                {widget.applyFilter && (
                  <div className="space-y-2 pl-2 border-l-2 border-brand-200">
                    {(widget.filters || []).map((filter, idx) => (
                      <div key={idx} className="flex items-center gap-1.5">
                        <select
                          value={filter.field || ''}
                          onChange={(e) => {
                            const filters = [...(widget.filters || [])];
                            filters[idx] = { ...filters[idx], field: e.target.value };
                            update('filters', filters);
                          }}
                          className="flex-1 px-2 py-1.5 text-xs border border-slate-200 rounded-lg"
                        >
                          <option value="">Field</option>
                          {FILTER_FIELDS.map((f) => (
                            <option key={f} value={f}>{f}</option>
                          ))}
                        </select>
                        <select
                          value={filter.operator || ''}
                          onChange={(e) => {
                            const filters = [...(widget.filters || [])];
                            filters[idx] = { ...filters[idx], operator: e.target.value };
                            update('filters', filters);
                          }}
                          className="w-24 px-2 py-1.5 text-xs border border-slate-200 rounded-lg"
                        >
                          <option value="">Op</option>
                          {FILTER_OPERATORS.map((op) => (
                            <option key={op} value={op}>{op}</option>
                          ))}
                        </select>
                        <input
                          value={filter.value || ''}
                          onChange={(e) => {
                            const filters = [...(widget.filters || [])];
                            filters[idx] = { ...filters[idx], value: e.target.value };
                            update('filters', filters);
                          }}
                          placeholder="Value"
                          className="flex-1 px-2 py-1.5 text-xs border border-slate-200 rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const filters = (widget.filters || []).filter((_, i) => i !== idx);
                            update('filters', filters);
                          }}
                          className="p-1 text-red-400 hover:text-red-600"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        const filters = [...(widget.filters || []), { field: '', operator: '', value: '' }];
                        update('filters', filters);
                      }}
                      className="flex items-center gap-1 text-xs text-brand-400 hover:text-brand-500 font-medium"
                    >
                      <Plus size={12} /> Add Filter
                    </button>
                  </div>
                )}
              </div>
            </section>
            <section>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Styling</h4>
              <div className="space-y-3">
                <div>
                  <label className={labelClass}>Font size ({widget.fontSize || 14}px)</label>
                  <input
                    type="range"
                    min={12}
                    max={18}
                    value={widget.fontSize || 14}
                    onChange={(e) => update('fontSize', parseInt(e.target.value))}
                    className="w-full accent-brand-400"
                  />
                </div>
                <div>
                  <label className={labelClass}>Header background</label>
                  <ColorPicker
                    value={widget.headerBackground || '#54bd95'}
                    onChange={(c) => update('headerBackground', c)}
                  />
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
