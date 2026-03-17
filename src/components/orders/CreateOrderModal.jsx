import { useForm } from 'react-hook-form';
import { X } from 'lucide-react';
import { useOrderStore } from '../../store/useOrderStore';
import { useState } from 'react';

const COUNTRIES = ['United States', 'Canada', 'Australia', 'Singapore', 'Hong Kong'];
const PRODUCTS = [
  'Fiber Internet 300 Mbps',
  '5G Unlimited Mobile Plan',
  'Fiber Internet 1 Gbps',
  'Business Internet 500 Mbps',
  'VoIP Corporate Package',
];
const STATUSES = ['Pending', 'In progress', 'Completed'];
const CREATORS = [
  'Mr. Michael Harris',
  'Mr. Ryan Cooper',
  'Ms. Olivia Carter',
  'Mr. Lucas Martin',
];

function generateOrderId() {
  return '#' + String(Math.floor(10000 + Math.random() * 90000));
}

export default function CreateOrderModal({ open, onClose, editData = null }) {
  const { addOrder, updateOrder } = useOrderStore();
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: editData
      ? {
          first_name: editData.first_name,
          last_name: editData.last_name,
          email: editData.email,
          phone: editData.phone,
          street_address: editData.street_address,
          city: editData.city,
          state: editData.state,
          postal_code: editData.postal_code,
          country: editData.country,
          product: editData.product,
          quantity: editData.quantity,
          unit_price: editData.unit_price,
          status: editData.status,
          created_by: editData.created_by,
        }
      : {
          first_name: '',
          last_name: '',
          email: '',
          phone: '',
          street_address: '',
          city: '',
          state: '',
          postal_code: '',
          country: '',
          product: '',
          quantity: 1,
          unit_price: '',
          status: 'Pending',
          created_by: '',
        },
  });

  const quantity = watch('quantity', 1);
  const unitPrice = watch('unit_price', 0);
  const totalAmount = (Number(quantity) * Number(unitPrice)).toFixed(2);

  if (!open) return null;

  const onSubmit = async (data) => {
    setSaving(true);
    setSubmitError(null);
    const orderData = {
      ...data,
      quantity: Number(data.quantity),
      unit_price: Number(data.unit_price),
      total_amount: Number(data.quantity) * Number(data.unit_price),
    };

    let result;
    if (editData) {
      result = await updateOrder(editData.id, orderData);
    } else {
      orderData.order_id = generateOrderId();
      result = await addOrder(orderData);
    }

    setSaving(false);
    if (result.success) {
      setSubmitError(null);
      reset();
      onClose();
    } else {
      setSubmitError(result.error || 'Failed to save order. Please check your Supabase configuration.');
    }
  };

  const inputStyle = (field) => ({
    width: '100%',
    padding: '8px 12px',
    fontSize: 14,
    border: `1px solid ${errors[field] ? '#ef4444' : '#e2e8f0'}`,
    borderRadius: 8,
    background: '#fff',
    outline: 'none',
    transition: 'all 0.2s ease',
    boxShadow: errors[field] ? '0 0 0 3px rgba(239,68,68,0.1)' : 'none',
  });

  const errorEl = (field) =>
    errors[field] ? (
      <p style={{ color: '#ef4444', fontSize: 12, marginTop: 4, fontWeight: 500 }}>
        {errors[field].message}
      </p>
    ) : null;

  const labelStyle = { display: 'block', fontSize: 14, fontWeight: 500, color: '#475569', marginBottom: 4 };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-4 sm:pt-10 overflow-y-auto">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div
        className="relative bg-white rounded-xl shadow-2xl mb-10"
        style={{
          width: 'calc(100% - 24px)',
          maxWidth: 640,
          margin: '0 auto',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 sticky top-0 bg-white z-10">
          <h2 className="text-lg font-heading font-semibold text-slate-800">
            {editData ? 'Edit Order' : 'Create Order'}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          {/* Error Banner */}
          {submitError && (
            <div className="p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">
              <strong>Error:</strong> {submitError}
            </div>
          )}

          {/* Customer Information */}
          <div>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
              Customer Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label style={labelStyle}>First name *</label>
                <input
                  {...register('first_name', { required: 'Please fill the field' })}
                  style={inputStyle('first_name')}
                  placeholder="John"
                />
                {errorEl('first_name')}
              </div>
              <div>
                <label style={labelStyle}>Last name *</label>
                <input
                  {...register('last_name', { required: 'Please fill the field' })}
                  style={inputStyle('last_name')}
                  placeholder="Doe"
                />
                {errorEl('last_name')}
              </div>
              <div>
                <label style={labelStyle}>Email id *</label>
                <input
                  type="email"
                  {...register('email', { required: 'Please fill the field' })}
                  style={inputStyle('email')}
                  placeholder="john@example.com"
                />
                {errorEl('email')}
              </div>
              <div>
                <label style={labelStyle}>Phone number *</label>
                <input
                  {...register('phone', { required: 'Please fill the field' })}
                  style={inputStyle('phone')}
                  placeholder="+1 234 567 890"
                />
                {errorEl('phone')}
              </div>
              <div className="sm:col-span-2">
                <label style={labelStyle}>Street Address *</label>
                <input
                  {...register('street_address', { required: 'Please fill the field' })}
                  style={inputStyle('street_address')}
                  placeholder="123 Main St"
                />
                {errorEl('street_address')}
              </div>
              <div>
                <label style={labelStyle}>City *</label>
                <input
                  {...register('city', { required: 'Please fill the field' })}
                  style={inputStyle('city')}
                  placeholder="New York"
                />
                {errorEl('city')}
              </div>
              <div>
                <label style={labelStyle}>State/Province *</label>
                <input
                  {...register('state', { required: 'Please fill the field' })}
                  style={inputStyle('state')}
                  placeholder="NY"
                />
                {errorEl('state')}
              </div>
              <div>
                <label style={labelStyle}>Postal code *</label>
                <input
                  {...register('postal_code', { required: 'Please fill the field' })}
                  style={inputStyle('postal_code')}
                  placeholder="10001"
                />
                {errorEl('postal_code')}
              </div>
              <div>
                <label style={labelStyle}>Country *</label>
                <select
                  {...register('country', { required: 'Please fill the field' })}
                  style={inputStyle('country')}
                >
                  <option value="">Select country</option>
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {errorEl('country')}
              </div>
            </div>
          </div>

          {/* Order Information */}
          <div>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
              Order Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label style={labelStyle}>Choose product *</label>
                <select
                  {...register('product', { required: 'Please fill the field' })}
                  style={inputStyle('product')}
                >
                  <option value="">Select product</option>
                  {PRODUCTS.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
                {errorEl('product')}
              </div>
              <div>
                <label style={labelStyle}>Quantity *</label>
                <input
                  type="number"
                  min={1}
                  {...register('quantity', {
                    required: 'Please fill the field',
                    min: { value: 1, message: 'Minimum value is 1' },
                    valueAsNumber: true,
                  })}
                  style={inputStyle('quantity')}
                />
                {errorEl('quantity')}
              </div>
              <div>
                <label style={labelStyle}>Unit price *</label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: 14, color: '#94a3b8' }}>$</span>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    {...register('unit_price', {
                      required: 'Please fill the field',
                      min: { value: 0, message: 'Must be 0 or more' },
                    })}
                    style={{ ...inputStyle('unit_price'), paddingLeft: 28 }}
                    placeholder="0.00"
                  />
                </div>
                {errorEl('unit_price')}
              </div>
              <div>
                <label style={labelStyle}>Total amount</label>
                <div
                  style={{
                    padding: '8px 12px',
                    fontSize: 14,
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: 8,
                    color: '#64748b',
                    fontWeight: 500,
                    cursor: 'not-allowed',
                  }}
                >
                  ${totalAmount}
                </div>
              </div>
              <div>
                <label style={labelStyle}>Status *</label>
                <select
                  {...register('status', { required: 'Please fill the field' })}
                  style={inputStyle('status')}
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                {errorEl('status')}
              </div>
              <div className="sm:col-span-2">
                <label style={labelStyle}>Created by *</label>
                <select
                  {...register('created_by', { required: 'Please fill the field' })}
                  style={inputStyle('created_by')}
                >
                  <option value="">Select creator</option>
                  {CREATORS.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {errorEl('created_by')}
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors w-full sm:w-auto text-center"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 text-sm font-medium text-white bg-brand-400 rounded-lg hover:bg-brand-500 transition-colors disabled:opacity-50 flex items-center gap-2 justify-center w-full sm:w-auto"
            >
              {saving && (
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              )}
              {editData ? 'Update' : 'Submit'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
