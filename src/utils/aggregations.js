/**
 * Aggregation utilities for widget data computation.
 * All functions operate on the filtered orders array from Zustand.
 */

const NUMERIC_FIELDS = ['quantity', 'unit_price', 'total_amount'];

const FIELD_MAP = {
  'Customer ID': 'order_id',
  'Customer name': (o) => `${o.first_name} ${o.last_name}`,
  'Email id': 'email',
  'Address': (o) => `${o.street_address}, ${o.city}, ${o.state}`,
  'Order date': 'order_date',
  'Product': 'product',
  'Created by': 'created_by',
  'Status': 'status',
  'Total amount': 'total_amount',
  'Unit price': 'unit_price',
  'Quantity': 'quantity',
  'Phone number': 'phone',
  'Order ID': 'order_id',
};

export function getFieldValue(order, field) {
  const mapping = FIELD_MAP[field];
  if (!mapping) return '';
  if (typeof mapping === 'function') return mapping(order);
  return order[mapping];
}

export function isNumericField(field) {
  const mapping = FIELD_MAP[field];
  if (typeof mapping === 'function') return false;
  return NUMERIC_FIELDS.includes(mapping);
}

export function aggregate(orders, metric, aggregation) {
  if (!orders || orders.length === 0) return 0;

  if (aggregation === 'Count') {
    return orders.length;
  }

  const values = orders
    .map((o) => {
      const val = getFieldValue(o, metric);
      return typeof val === 'string' ? parseFloat(val) : val;
    })
    .filter((v) => !isNaN(v));

  if (values.length === 0) return 0;

  if (aggregation === 'Sum') {
    return values.reduce((sum, v) => sum + v, 0);
  }

  if (aggregation === 'Average') {
    return values.reduce((sum, v) => sum + v, 0) / values.length;
  }

  return 0;
}

export function formatValue(value, dataFormat = 'Number', decimalPrecision = 0) {
  const num = Number(value);
  if (isNaN(num)) return value;

  if (dataFormat === 'Currency') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: decimalPrecision,
      maximumFractionDigits: decimalPrecision,
    }).format(num);
  }

  return num.toFixed(decimalPrecision);
}

export function groupBy(orders, field) {
  const groups = {};
  orders.forEach((order) => {
    const key = getFieldValue(order, field) || 'Unknown';
    if (!groups[key]) groups[key] = [];
    groups[key].push(order);
  });
  return groups;
}

export function groupAndSum(orders, xField, yField) {
  const groups = groupBy(orders, xField);
  return Object.entries(groups).map(([name, items]) => {
    const sum = items.reduce((acc, o) => {
      const val = parseFloat(getFieldValue(o, yField));
      return acc + (isNaN(val) ? 0 : val);
    }, 0);
    return { name, value: Math.round(sum * 100) / 100 };
  });
}

export function groupAndCount(orders, field) {
  const groups = groupBy(orders, field);
  return Object.entries(groups).map(([name, items]) => ({
    name,
    value: items.length,
  }));
}

export function filterOrdersByDate(orders, dateFilter) {
  if (!dateFilter || dateFilter === 'all') return orders;

  const now = new Date();
  let startDate;

  switch (dateFilter) {
    case 'today':
      startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      break;
    case '7days':
      startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      break;
    case '30days':
      startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      break;
    case '90days':
      startDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
      break;
    default:
      return orders;
  }

  return orders.filter((o) => new Date(o.order_date) >= startDate);
}

export function applyTableFilters(orders, filters) {
  if (!filters || filters.length === 0) return orders;

  return orders.filter((order) =>
    filters.every((f) => {
      if (!f.field || !f.operator || f.value === undefined || f.value === '') return true;
      const fieldVal = String(getFieldValue(order, f.field) || '').toLowerCase();
      const filterVal = f.value.toLowerCase();

      switch (f.operator) {
        case 'contains':
          return fieldVal.includes(filterVal);
        case 'equals':
          return fieldVal === filterVal;
        case 'starts with':
          return fieldVal.startsWith(filterVal);
        default:
          return true;
      }
    })
  );
}

export function sortOrders(orders, sortBy) {
  if (!sortBy) return orders;
  const sorted = [...orders];
  switch (sortBy) {
    case 'Ascending':
      return sorted.sort((a, b) => (a.order_id || '').localeCompare(b.order_id || ''));
    case 'Descending':
      return sorted.sort((a, b) => (b.order_id || '').localeCompare(a.order_id || ''));
    case 'Order date':
      return sorted.sort((a, b) => new Date(b.order_date) - new Date(a.order_date));
    default:
      return sorted;
  }
}
