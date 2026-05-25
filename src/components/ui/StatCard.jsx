export default function StatCard({ label, value }) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
          {label}
        </p>
        <p className="mt-2 text-xl font-black text-slate-950">{value}</p>
      </div>
    );
  }
  