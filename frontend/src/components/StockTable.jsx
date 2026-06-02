function badge(s) {
  if (s.quantity <= s.minimum_threshold)
    return 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300';
  if (s.quantity <= s.minimum_threshold * 2)
    return 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300';
  return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300';
}
function label(s) {
  if (s.quantity <= s.minimum_threshold) return 'Low';
  if (s.quantity <= s.minimum_threshold * 2) return 'Watch';
  return 'Healthy';
}
export default function StockTable({ stocks }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 uppercase text-xs">
          <tr>
            <th className="text-left px-4 py-3">Product</th>
            <th className="text-left px-4 py-3">SKU</th>
            <th className="text-left px-4 py-3">Warehouse</th>
            <th className="text-left px-4 py-3">Bin</th>
            <th className="text-right px-4 py-3">Qty</th>
            <th className="text-right px-4 py-3">Min</th>
            <th className="text-center px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {stocks.map(s => (
            <tr key={s.id} className="border-t border-slate-100 dark:border-slate-800">
              <td className="px-4 py-3 font-medium">{s.product_name}</td>
              <td className="px-4 py-3 text-slate-500">{s.SKU}</td>
              <td className="px-4 py-3">{s.warehouse_name}</td>
              <td className="px-4 py-3 text-slate-500">{s.bin_location || '—'}</td>
              <td className="px-4 py-3 text-right font-mono">{s.quantity}</td>
              <td className="px-4 py-3 text-right text-slate-500">{s.minimum_threshold}</td>
              <td className="px-4 py-3 text-center">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${badge(s)}`}>{label(s)}</span>
              </td>
            </tr>
          ))}
          {stocks.length === 0 && (
            <tr><td colSpan="7" className="text-center py-8 text-slate-500">No stock yet.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
