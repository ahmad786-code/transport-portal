export default function SummaryRow({ label, value, strong }) {
    return (
      <div className="flex items-center justify-between gap-4 border-b border-slate-200 py-2 last:border-0">
        <span className="text-sm font-bold text-slate-500">{label}</span>
        <span
          className={`text-right ${
            strong ? "text-lg font-black text-slate-950" : "text-sm font-bold"
          }`}
        >
          {value}
        </span>
      </div>
    );
  }
  