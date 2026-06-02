const tones = {
  indigo:  'from-indigo-500/20 to-indigo-500/5 text-indigo-600 dark:text-indigo-300',
  rose:    'from-rose-500/20 to-rose-500/5 text-rose-600 dark:text-rose-300',
  emerald: 'from-emerald-500/20 to-emerald-500/5 text-emerald-600 dark:text-emerald-300',
};
export default function KpiCard({ icon, label, value, tone='indigo' }) {
  return (
    <div className={`rounded-xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br ${tones[tone]} bg-white dark:bg-slate-900 p-5`}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{label}</span>
        <span className="w-9 h-9 grid place-items-center rounded-lg bg-white/70 dark:bg-slate-800">{icon}</span>
      </div>
      <div className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">{value}</div>
    </div>
  );
}
