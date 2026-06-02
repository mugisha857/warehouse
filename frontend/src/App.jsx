import { useEffect, useState } from 'react';
import { Moon, Sun, Boxes, AlertTriangle, Warehouse, ArrowLeftRight, Plus } from 'lucide-react';
import api from './lib/api';
import KpiCard from './components/KpiCard';
import StockTable from './components/StockTable';
import TransferModal from './components/TransferModal';
import WarehousePanel from './components/WarehousePanel';

export default function App() {
  const [dark, setDark] = useState(true);
  const [kpi, setKpi] = useState({ total_items: 0, low_stock: 0, active_warehouses: 0 });
  const [stocks, setStocks] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [showTransfer, setShowTransfer] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  const refresh = async () => {
    const [k, s, w] = await Promise.all([
      api.get('/dashboard/kpi'),
      api.get('/stocks'),
      api.get('/warehouses'),
    ]);
    setKpi(k.data); setStocks(s.data); setWarehouses(w.data);
  };

  useEffect(() => { refresh().catch(console.error); }, []);

  return (
    <div className="min-h-screen text-slate-800 dark:text-slate-100">
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-indigo-600 grid place-items-center text-white font-bold">SW</div>
            <div>
              <h1 className="text-lg font-semibold">Smart Warehouse Control</h1>
              <p className="text-xs text-slate-500">Multi-warehouse inventory dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setShowTransfer(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium">
              <ArrowLeftRight size={16}/> Transfer Stock
            </button>
            <button onClick={() => setDark(!dark)}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800">
              {dark ? <Sun size={18}/> : <Moon size={18}/>}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 space-y-6">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <KpiCard icon={<Boxes/>}        label="Total Items"       value={kpi.total_items}      tone="indigo"/>
          <KpiCard icon={<AlertTriangle/>} label="Low Stock Alerts" value={kpi.low_stock}        tone="rose"/>
          <KpiCard icon={<Warehouse/>}     label="Active Warehouses" value={kpi.active_warehouses} tone="emerald"/>
        </section>

        <WarehousePanel warehouses={warehouses}/>

        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <h2 className="font-semibold">Stock Inventory</h2>
            <span className="text-xs text-slate-500">{stocks.length} items</span>
          </div>
          <StockTable stocks={stocks} warehouses={warehouses}/>
        </section>
      </main>

      {showTransfer && (
        <TransferModal
          stocks={stocks}
          warehouses={warehouses}
          onClose={() => setShowTransfer(false)}
          onDone={() => { setShowTransfer(false); refresh(); }}
        />
      )}
    </div>
  );
}
