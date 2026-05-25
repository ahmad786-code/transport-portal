import { money } from "../../utils/format";
import { buttonSecondary } from "../../components/ui/buttonStyle";
import EmptyState from "../../components/ui/EmptyState";
import StatusBadge from "../../components/ui/StatusBadge";
import Info from "../../components/ui/Info";
 
export default function TruckProfile({ selectedTruck, truckMaintenance, onAddMaintenance }) {
  if (!selectedTruck) return <EmptyState text="No truck selected." />;

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Truck Profile
          </p>
          <h3 className="text-2xl font-black">{selectedTruck.truckNo}</h3>
        </div>
        <StatusBadge value={selectedTruck.status} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <Info label="Trailer No" value={selectedTruck.trailerNo || "-"} />
        <Info label="Model" value={selectedTruck.model || "-"} />
        <Info label="Driver" value={selectedTruck.driverName || "-"} />
        <Info label="Phone" value={selectedTruck.driverPhone || "-"} />
        <Info label="Last Maintenance" value={selectedTruck.lastMaintenanceDate || "-"} />
        <Info label="Next Due" value={selectedTruck.nextMaintenanceDue || "-"} />
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <h4 className="font-black">Maintenance History</h4>
        <button onClick={onAddMaintenance} className={buttonSecondary} type="button">
          Add
        </button>
      </div>

      <div className="mt-3 space-y-3">
        {truckMaintenance.length === 0 && <EmptyState text="No maintenance record found." />}

        {truckMaintenance.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-slate-100 bg-slate-50 p-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-black">{item.maintenanceType}</p>
                <p className="text-sm text-slate-500">{item.workshopName}</p>
              </div>
              <p className="font-black">{money(item.totalCost)}</p>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
              <Info label="Date" value={item.date} />
              <Info label="Payment" value={item.paymentStatus} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
