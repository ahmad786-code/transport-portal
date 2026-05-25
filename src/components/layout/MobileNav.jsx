import { NAV_ITEMS } from "../../constants/company";

export default function MobileNav({ activePage, setActivePage }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white px-2 py-2 md:hidden">
      <div className="grid grid-cols-4 gap-1">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={`rounded-2xl px-2 py-2 text-xs font-bold ${
              activePage === item.id
                ? "bg-slate-950 text-white"
                : "text-slate-500"
            }`}
            type="button"
          >
            <div className="text-lg">{item.icon}</div>
            <div className="mt-1 truncate">{item.label}</div>
          </button>
        ))}
      </div>
    </nav>
  );
}
