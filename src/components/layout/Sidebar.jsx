import { COMPANY_NAME, NAV_ITEMS } from "../../constants/company";

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-slate-200 bg-white md:block">
      <div className="border-b border-slate-100 p-5">
        <div className="rounded-2xl bg-slate-950 p-4 text-white">
          <p className="text-xs font-medium text-slate-300">Transport Portal</p>
          <h1 className="mt-1 text-lg font-black leading-tight">{COMPANY_NAME}</h1>
        </div>
      </div>

      <nav className="space-y-2 p-4">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold transition ${
              activePage === item.id
                ? "bg-slate-950 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
            type="button"
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
