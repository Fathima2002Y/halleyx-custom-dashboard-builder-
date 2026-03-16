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

  const inputClass = (field) =>
    `w-full px-3 py-2 text-sm border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-brand-400/30 focus:border-brand-400 transition-all ${
      errors[field] ? 'border-red-300' : 'border-slate-200'
    }`;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-10 overflow-y-auto">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 mb-10">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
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
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">First name *</label>
                <input
                  {...register('first_name', { required: true })}
                  className={inputClass('first_name')}
                  placeholder="John"
                />
                {errors.first_name && <p className="text-xs text-red-500 mt-1">Please fill the field</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Last name *</label>
                <input
                  {...register('last_name', { required: true })}
                  className={inputClass('last_name')}
                  placeholder="Doe"
                />
                {errors.last_name && <p className="text-xs text-red-500 mt-1">Please fill the field</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Email id *</label>
                <input
                  type="email"
                  {...register('email', { required: true })}
                  className={inputClass('email')}
                  placeholder="john@example.com"
                />
                {errors.email && <p className="text-xs text-red-500 mt-1">Please fill the field</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Phone number *</label>
                <input
                  {...register('phone', { required: true })}
                  className={inputClass('phone')}
                  placeholder="+1 234 567 890"
                />
                {errors.phone && <p className="text-xs text-red-500 mt-1">Please fill the field</p>}
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-600 mb-1">Street Address *</label>
                <input
                  {...register('street_address', { required: true })}
                  className={inputClass('street_address')}
                  placeholder="123 Main St"
                />
                {errors.street_address && <p className="text-xs text-red-500 mt-1">Please fill the field</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">City *</label>
                <input
                  {...register('city', { required: true })}
                  className={inputClass('city')}
                  placeholder="New York"
                />
                {errors.city && <p className="text-xs text-red-500 mt-1">Please fill the field</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">State/Province *</label>
                <input
                  {...register('state', { required: true })}
                  className={inputClass('state')}
                  placeholder="NY"
                />
                {errors.state && <p className="text-xs text-red-500 mt-1">Please fill the field</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Postal code *</label>
                <input
                  {...register('postal_code', { required: true })}
                  className={inputClass('postal_code')}
                  placeholder="10001"
                />
                {errors.postal_code && <p className="text-xs text-red-500 mt-1">Please fill the field</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Country *</label>
                <select
                  {...register('country', { required: true })}
                  className={inputClass('country')}
                >
                  <option value="">Select country</option>
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {errors.country && <p className="text-xs text-red-500 mt-1">Please fill the field</p>}
              </div>
            </div>
          </div>

          {/* Order Information */}
          <div>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
              Order Information
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-600 mb-1">Choose product *</label>
                <select
                  {...register('product', { required: true })}
                  className={inputClass('product')}
                >
                  <option value="">Select product</option>
                  {PRODUCTS.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
                {errors.product && <p className="text-xs text-red-500 mt-1">Please fill the field</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Quantity *</label>
                <input
                  type="number"
                  min={1}
                  {...register('quantity', { required: true, min: 1 })}
                  className={inputClass('quantity')}
                />
                {errors.quantity && <p className="text-xs text-red-500 mt-1">Please fill the field</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Unit price *</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">$</span>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    {...register('unit_price', { required: true, min: 0 })}
                    className={`${inputClass('unit_price')} pl-7`}
                    placeholder="0.00"
                  />
                </div>
                {errors.unit_price && <p className="text-xs text-red-500 mt-1">Please fill the field</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Total amount</label>
                <div className="px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-600 font-medium">
                  ${totalAmount}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Status *</label>
                <select
                  {...register('status', { required: true })}
                  className={inputClass('status')}
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                {errors.status && <p className="text-xs text-red-500 mt-1">Please fill the field</p>}
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-600 mb-1">Created by *</label>
                <select
                  {...register('created_by', { required: true })}
                  className={inputClass('created_by')}
                >
                  <option value="">Select creator</option>
                  {CREATORS.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {errors.created_by && <p className="text-xs text-red-500 mt-1">Please fill the field</p>}
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 text-sm font-medium text-white bg-brand-400 rounded-lg hover:bg-brand-500 transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {saving && (
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              )}
              {editData ? 'Update Order' : 'Create Order'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
