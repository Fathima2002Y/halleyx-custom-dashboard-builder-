import { useState, useRef, useEffect } from 'react';

const PRESET_COLORS = [
  '#54bd95', '#3b82f6', '#8b5cf6', '#ef4444', '#f59e0b',
  '#ec4899', '#14b8a6', '#f97316', '#6366f1', '#10b981',
];

export default function ColorPicker({ value = '#54bd95', onChange }) {
  const [open, setOpen] = useState(false);
  const [hex, setHex] = useState(value);
  const ref = useRef(null);

  useEffect(() => {
    setHex(value);
  }, [value]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isValidHex = (h) => /^#[0-9A-Fa-f]{6}$/.test(h);

  const handleHexChange = (e) => {
    let val = e.target.value;
    if (!val.startsWith('#')) val = '#' + val;
    setHex(val);
    if (isValidHex(val)) {
      onChange(val);
    }
  };

  const handlePickerChange = (e) => {
    const val = e.target.value;
    setHex(val);
    onChange(val);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg hover:border-slate-300 transition-colors bg-white"
      >
        <div
          className="w-6 h-6 rounded-md border border-slate-200 shadow-inner"
          style={{ backgroundColor: value }}
        />
        <span className="text-sm text-slate-600 font-mono">{value}</span>
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-2 p-3 bg-white border border-slate-200 rounded-xl shadow-xl z-30 w-56">
          {/* Preset swatches */}
          <div className="grid grid-cols-5 gap-2 mb-3">
            {PRESET_COLORS.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => {
                  setHex(color);
                  onChange(color);
                }}
                className={`w-8 h-8 rounded-lg border-2 transition-transform hover:scale-110 ${
                  value === color ? 'border-slate-800 scale-110' : 'border-transparent'
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>

          {/* Native color picker */}
          <div className="mb-2">
            <input
              type="color"
              value={isValidHex(hex) ? hex : '#54bd95'}
              onChange={handlePickerChange}
              className="w-full h-8 rounded cursor-pointer border-0"
            />
          </div>

          {/* Hex input */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">HEX</span>
            <input
              type="text"
              value={hex}
              onChange={handleHexChange}
              maxLength={7}
              className={`flex-1 px-2 py-1.5 text-sm font-mono border rounded-lg ${
                isValidHex(hex) ? 'border-slate-200' : 'border-red-300'
              }`}
            />
          </div>
        </div>
      )}
    </div>
  );
}
