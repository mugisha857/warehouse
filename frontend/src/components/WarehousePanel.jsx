export default function WarehousePanel({ warehouses }) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {warehouses.map(w => {
        const pct = w.capacity ? Math.min(100, Math.round((w.used_capacity / w.capacity) * 100)) : 0;
        const tone = pct >= 90 ? 'bg-rose-500' : pct >= 70 ? 'bg-amber-500' : 'bg-emerald-500';
        return (
          <div key={w.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold">{w.name}</h3>
                <p className="text-xs text-slate-500">{w.location}</p>
              </div>
              <span className="text-xs px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-800">{w.sku_count} SKUs</span>
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-500">Capacity</span>
                <span className="font-medium">{w.used_capacity} / {w.capacity}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div className={`h-full ${tone}`} style={{ width: `${pct}%` }}/>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
