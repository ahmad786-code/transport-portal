export default function StatusBadge({ value }) {
    const styles = {
      Active: "bg-emerald-100 text-emerald-700",
      "On Trip": "bg-blue-100 text-blue-700",
      "Under Maintenance": "bg-amber-100 text-amber-700",
      Inactive: "bg-slate-100 text-slate-600",
      Paid: "bg-emerald-100 text-emerald-700",
      Partial: "bg-amber-100 text-amber-700",
      Unpaid: "bg-rose-100 text-rose-700",
      Overdue: "bg-red-100 text-red-700",
      "Payment Awaited": "bg-rose-100 text-rose-700",
      "Partial Payment": "bg-amber-100 text-amber-700",
      "Full Payment Received": "bg-emerald-100 text-emerald-700",
      Disputed: "bg-red-100 text-red-700",
    };
  
    return (
      <span
        className={`inline-flex rounded-full px-3 py-1 text-xs font-black ${
          styles[value] || "bg-slate-100 text-slate-600"
        }`}
      >
        {value}
      </span>
    );
  }
  