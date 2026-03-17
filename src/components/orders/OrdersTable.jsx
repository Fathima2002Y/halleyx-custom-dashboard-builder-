import { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { MoreVertical, Edit2, Trash2 } from 'lucide-react';

const STATUS_STYLES = {
  'Pending': {
    background: '#fef3c7',
    color: '#d97706',
    border: 'none',
  },
  'In progress': {
    background: '#dbeafe',
    color: '#1d4ed8',
    border: 'none',
  },
  'Completed': {
    background: '#dcfce7',
    color: '#16a34a',
    border: 'none',
  },
};

function StatusBadge({ status }) {
  const base = STATUS_STYLES[status] || { background: '#f1f5f9', color: '#64748b', border: 'none' };
  return (
    <span
      style={{
        ...base,
        padding: '3px 12px',
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 600,
        display: 'inline-block',
        whiteSpace: 'nowrap',
      }}
    >
      {status}
    </span>
  );
}

function ActionMenu({ onEdit, onDelete }) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);
  const menuRef = useRef(null);
  const [menuPos, setMenuPos] = useState({ top: 0, left: 0 });

  const handleToggle = useCallback(() => {
    if (!open && btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      setMenuPos({
        top: rect.bottom + 4,
        left: rect.right - 140,
      });
    }
    setOpen((v) => !v);
  }, [open]);

  // Close on click outside (both button and menu)
  useEffect(() => {
    if (!open) return;
    function handleMouseDown(e) {
      if (
        btnRef.current && btnRef.current.contains(e.target)
      ) return;
      if (
        menuRef.current && menuRef.current.contains(e.target)
      ) return;
      setOpen(false);
    }
    document.addEventListener('mousedown', handleMouseDown);
    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, [open]);

  return (
    <>
      <button
        ref={btnRef}
        onClick={handleToggle}
        style={{
          padding: 6,
          borderRadius: 8,
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          color: '#94a3b8',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#475569'; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#94a3b8'; }}
      >
        <MoreVertical size={16} />
      </button>
      {open && createPortal(
        <div
          ref={menuRef}
          style={{
            position: 'fixed',
            top: menuPos.top,
            left: menuPos.left,
            background: 'white',
            border: '1px solid #e2e8f0',
            borderRadius: 10,
            boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
            minWidth: 140,
            overflow: 'hidden',
            zIndex: 9999,
          }}
        >
          <button
            onClick={() => { setOpen(false); onEdit(); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              width: '100%',
              padding: '10px 14px',
              fontSize: 13,
              fontWeight: 500,
              color: '#0f172a',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              textAlign: 'left',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#f8fafc'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
          >
            <Edit2 size={13} color="#64748b" />
            Edit
          </button>
          <button
            onClick={() => { setOpen(false); onDelete(); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              width: '100%',
              padding: '10px 14px',
              fontSize: 13,
              fontWeight: 500,
              color: '#ef4444',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              textAlign: 'left',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#fef2f2'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
          >
            <Trash2 size={13} color="#ef4444" />
            Delete
          </button>
        </div>,
        document.body
      )}
    </>
  );
}

export default function OrdersTable({ orders, onEdit, onDelete }) {
  const thStyle = { whiteSpace: 'nowrap', overflow: 'hidden' };
  const tdNoWrap = { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: '#334155' };
  const tdEllipsis = { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '0', color: '#334155' };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
        <table
          className="text-sm"
          style={{
            width: '100%',
            minWidth: '1200px',
            borderCollapse: 'collapse',
            tableLayout: 'fixed',
          }}
        >
          <colgroup>
            <col style={{ width: '110px' }} />
            <col style={{ width: '150px' }} />
            <col style={{ width: '210px' }} />
            <col style={{ width: '55px' }} />
            <col style={{ width: '110px' }} />
            <col style={{ width: '110px' }} />
            <col style={{ width: '125px' }} />
            <col style={{ width: '160px' }} />
            <col style={{ width: '115px' }} />
            <col style={{ width: '80px' }} />
          </colgroup>
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="text-left px-4 py-3 font-medium text-slate-500" style={thStyle}>Order ID</th>
              <th className="text-left px-4 py-3 font-medium text-slate-500" style={thStyle}>Customer</th>
              <th className="text-left px-4 py-3 font-medium text-slate-500" style={thStyle}>Product</th>
              <th className="text-left px-4 py-3 font-medium text-slate-500" style={thStyle}>Qty</th>
              <th className="text-left px-4 py-3 font-medium text-slate-500" style={thStyle}>Unit Price</th>
              <th className="text-left px-4 py-3 font-medium text-slate-500" style={thStyle}>Total</th>
              <th className="text-left px-4 py-3 font-medium text-slate-500" style={thStyle}>Status</th>
              <th className="text-left px-4 py-3 font-medium text-slate-500" style={thStyle}>Created By</th>
              <th className="text-left px-4 py-3 font-medium text-slate-500" style={thStyle}>Date</th>
              <th className="text-left px-4 py-3 font-medium text-slate-500" style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-4 py-3 font-medium" style={{ ...tdNoWrap, color: '#0d9488' }}>{order.order_id}</td>
                <td className="px-4 py-3" style={tdEllipsis}>
                  {order.first_name} {order.last_name}
                </td>
                <td className="px-4 py-3" style={tdEllipsis}>{order.product}</td>
                <td className="px-4 py-3" style={tdNoWrap}>{order.quantity}</td>
                <td className="px-4 py-3" style={tdNoWrap}>${Number(order.unit_price).toFixed(2)}</td>
                <td className="px-4 py-3 font-medium" style={tdNoWrap}>${Number(order.total_amount).toFixed(2)}</td>
                <td className="px-4 py-3" style={tdNoWrap}>
                  <StatusBadge status={order.status} />
                </td>
                <td className="px-4 py-3" style={tdEllipsis}>{order.created_by}</td>
                <td className="px-4 py-3 text-xs" style={{ ...tdNoWrap, color: '#64748b' }}>
                  {new Date(order.order_date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </td>
                <td className="px-4 py-3" style={{ whiteSpace: 'nowrap', color: '#334155' }}>
                  <ActionMenu
                    onEdit={() => onEdit(order)}
                    onDelete={() => onDelete(order)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
