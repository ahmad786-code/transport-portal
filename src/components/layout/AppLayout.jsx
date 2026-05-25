import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import MobileNav from "./MobileNav";

export default function AppLayout({ activePage, setActivePage, children }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <main className="min-h-screen pb-24 md:ml-64 md:pb-0">
        <Topbar />

        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>

      <MobileNav activePage={activePage} setActivePage={setActivePage} />
    </div>
  );
}
