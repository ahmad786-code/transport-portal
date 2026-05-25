export default function Info({ label, value }) {
    return (
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
          {label}
        </p>
        <p className="mt-1 truncate text-sm font-bold text-slate-800">{value}</p>
      </div>
    );
  }
  