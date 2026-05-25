import { COMPANY_NAME } from "../../constants/company";

export default function Topbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {COMPANY_NAME}
          </p>
          <h2 className="text-lg font-black text-slate-950">
            Fleet, Trips & Payments
          </h2>
        </div>

        <div className="hidden rounded-2xl bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600 sm:block">
         GTL🚛
        </div>
      </div>
    </header>
  );
}
