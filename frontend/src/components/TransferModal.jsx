import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import api from '../lib/api';

export default function TransferModal({ stocks, warehouses, onClose, onDone }) {
  const [stockId, setStockId] = useState('');
  const [destId, setDestId] = useState('');
  const [qty, setQty] = useState(1);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const stock = useMemo(() => stocks.find(s => s.id === Number(stockId)), [stockId, stocks]);
  const destOptions = warehouses.filter(w => !stock || w.id !== stock.warehouse_id);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!stock) return setError('Select a product');
    if (!destId) return setError('Select destination warehouse');
    const q = Number(qty);
    if (!q || q <= 0) return setError('Quantity must be > 0');
    if (q > stock.quantity) return setError(`Only ${stock.quantity} available at source`);
    try {
      setLoading(true);
      await api.post('/movements/transfer', {
        stock_id: stock.id, destination_warehouse_id: Number(destId), quantity: q,
      });
      onDone();
    } catch (e) {
      setError(e.response?.data?.error || 'Transfer failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/50 grid place-items-center z-50 p-4">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
        <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-800">
          <h3 className="font-semibold">Stock Transfer</h3>
          <button onClick={onClose}><X size={18}/></button>
        </div>
        <form onSubmit={submit} className="p-5 space-y-4">
          <Field label="Product (source stock)">
            <select required value={stockId} onChange={e=>setStockId(e.target.value)} className={inp}>
              <option value="">— Select product —</option>
              {stocks.map(s => (
                <option key={s.id} value={s.id}>
                  {s.product_name} · {s.SKU} @ {s.warehouse_name} (qty {s.quantity})
                </option>
              ))}
            </select>
          </Field>

          <Field label="Source Warehouse">
            <input disabled value={stock?.warehouse_name || ''} placeholder="Auto from product" className={inp}/>
          </Field>

          <Field label="Destination Warehouse">
            <select required value={destId} onChange={e=>setDestId(e.target.value)} className={inp}>
              <option value="">— Select destination —</option>
              {destOptions.map(w => <option key={w.id} value={w.id}>{w.name} — {w.location}</option>)}
            </select>
          </Field>

          <Field label={`Quantity ${stock ? `(max ${stock.quantity})` : ''}`}>
            <input type="number" min="1" max={stock?.quantity || undefined}
              value={qty} onChange={e=>setQty(e.target.value)} className={inp}/>
          </Field>

          {error && <p className="text-sm text-rose-500">{error}</p>}

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700">Cancel</button>
            <button disabled={loading}
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-50">
              {loading ? 'Transferring…' : 'Confirm Transfer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const inp = 'w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-indigo-500';
function Field({ label, children }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-slate-500 mb-1 block">{label}</span>
      {children}
    </label>
  );
}
