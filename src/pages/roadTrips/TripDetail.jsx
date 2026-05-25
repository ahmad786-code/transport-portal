import Info from "../../components/ui/Info";
import StatusBadge from "../../components/ui/StatusBadge";
import EmptyState from "../../components/ui/EmptyState";
// import { buttonPrimary, buttonSecondary } from "../components/ui/buttonStyles";
import { money } from "../../utils/format";
import { buttonPrimary,buttonSecondary } from "../../components/ui/buttonStyle";
 
export default function TripDetail({ selectedTrip, onCreateInvoice }) {
  if (!selectedTrip) return <EmptyState text="No road trip selected." />;

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Trip Detail
          </p>
          <h3 className="text-2xl font-black">{selectedTrip.tripNo}</h3>
          <p className="text-sm text-slate-500">
            {selectedTrip.origin} → {selectedTrip.destination}
          </p>
        </div>
        <StatusBadge value={selectedTrip.paymentStatus} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <Info label="Truck" value={selectedTrip.truckNo} />
        <Info label="Customer" value={selectedTrip.customerName} />
        <Info label="Container" value={selectedTrip.containerNo || "-"} />
        <Info label="Seal No" value={selectedTrip.sealNo || "-"} />
        <Info label="Weight" value={selectedTrip.weight || "-"} />
        <Info label="Size" value={selectedTrip.size || "-"} />
      </div>

      <div className="mt-5 rounded-2xl bg-slate-50 p-4">
        <h4 className="font-black">Financial Summary</h4>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <Info label="Import Freight" value={money(selectedTrip.importFreight)} />
          <Info label="Export Freight" value={money(selectedTrip.exportFreight)} />
          <Info label="MTY Box" value={money(selectedTrip.mtyBoxFreight)} />
          <Info label="Broker" value={money(selectedTrip.brokerCommission)} />
          <Info label="Expense" value={money(selectedTrip.roundTripExpense)} />
          <Info label="P&L" value={money(selectedTrip.profitLoss)} />
          <Info label="Received" value={money(selectedTrip.receivedAmount)} />
          <Info label="Balance" value={money(selectedTrip.balanceReceivable)} />
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <button onClick={() => onCreateInvoice(selectedTrip)} className={buttonPrimary} type="button">
          Create Invoice
        </button>
        <button onClick={() => window.print()} className={buttonSecondary} type="button">
          Print Trip Detail
        </button>
      </div>
    </section>
  );
}
