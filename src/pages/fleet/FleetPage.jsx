import { useState } from "react";
import PageHeader from "../../components/ui/PageHeader";
import StatusBadge from "../../components/ui/StatusBadge";
import Info from "../../components/ui/Info";
import Modal from "../../components/ui/Modal";
import { inputClass, buttonPrimary } from "../../components/ui/buttonStyle";
inputClass
import { money, toNum } from "../../utils/format";
import TruckForm from "./TruckForm";
import MaintenanceForm from "./MaintenanceForm";
import TruckProfile from "./TruckProfile";
 

export default function FleetPage({ trucks, setTrucks, maintenances, setMaintenances }) {
  const [query, setQuery] = useState("");
  const [selectedTruckId, setSelectedTruckId] = useState(trucks[0]?.id || "");
  const [showTruckModal, setShowTruckModal] = useState(false);
  const [showMaintenanceModal, setShowMaintenanceModal] = useState(false);

  const filteredTrucks = trucks.filter((truck) => {
    const text = `${truck.truckNo} ${truck.driverName} ${truck.status}`.toLowerCase();
    return text.includes(query.toLowerCase());
  });

  const selectedTruck =
    trucks.find((truck) => truck.id === selectedTruckId) || filteredTrucks[0] || null;

  const truckMaintenance = selectedTruck
    ? maintenances.filter((item) => item.truckId === selectedTruck.id)
    : [];

  const saveTruck = (truck) => {
    setTrucks((prev) => [truck, ...prev]);
    setSelectedTruckId(truck.id);
    setShowTruckModal(false);
  };

  const saveMaintenance = (record) => {
    setMaintenances((prev) => [record, ...prev]);

    setTrucks((prev) =>
      prev.map((truck) =>
        truck.id === record.truckId
          ? {
              ...truck,
              lastMaintenanceDate: record.date,
              nextMaintenanceDue: record.nextDueDate,
              totalMaintenanceCost:
                toNum(truck.totalMaintenanceCost) + toNum(record.totalCost),
            }
          : truck
      )
    );

    setShowMaintenanceModal(false);
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title="Fleet Management"
        subtitle="Truck profile, driver details and truck maintenance history."
        action={
          <button onClick={() => setShowTruckModal(true)} className={buttonPrimary} type="button">
            Add Truck
          </button>
        }
      />

      <input
        className={inputClass}
        placeholder="Search truck number, driver or status..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-3xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="grid gap-3 md:hidden">
            {filteredTrucks.map((truck) => (
              <button
                key={truck.id}
                onClick={() => setSelectedTruckId(truck.id)}
                className={`rounded-2xl border p-4 text-left ${
                  selectedTruck?.id === truck.id
                    ? "border-slate-950 bg-slate-50"
                    : "border-slate-100 bg-white"
                }`}
                type="button"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-lg font-black">{truck.truckNo}</p>
                    <p className="text-sm text-slate-500">Trailer: {truck.trailerNo || "-"}</p>
                  </div>
                  <StatusBadge value={truck.status} />
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Info label="Driver" value={truck.driverName || "-"} />
                  <Info label="Maintenance" value={money(truck.totalMaintenanceCost)} />
                </div>
              </button>
            ))}
          </div>

          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Truck No</th>
                  <th className="px-4 py-3">Trailer</th>
                  <th className="px-4 py-3">Driver</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Next Due</th>
                  <th className="px-4 py-3">Cost</th>
                </tr>
              </thead>

              <tbody>
                {filteredTrucks.map((truck) => (
                  <tr
                    key={truck.id}
                    onClick={() => setSelectedTruckId(truck.id)}
                    className="cursor-pointer border-t border-slate-100 hover:bg-slate-50"
                  >
                    <td className="px-4 py-3 font-black">{truck.truckNo}</td>
                    <td className="px-4 py-3">{truck.trailerNo || "-"}</td>
                    <td className="px-4 py-3">{truck.driverName || "-"}</td>
                    <td className="px-4 py-3"><StatusBadge value={truck.status} /></td>
                    <td className="px-4 py-3">{truck.nextMaintenanceDue || "-"}</td>
                    <td className="px-4 py-3 font-bold">{money(truck.totalMaintenanceCost)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <TruckProfile
          selectedTruck={selectedTruck}
          truckMaintenance={truckMaintenance}
          onAddMaintenance={() => setShowMaintenanceModal(true)}
        />
      </div>

      {showTruckModal && (
        <Modal title="Add Truck" onClose={() => setShowTruckModal(false)}>
          <TruckForm onSave={saveTruck} onCancel={() => setShowTruckModal(false)} />
        </Modal>
      )}

      {showMaintenanceModal && selectedTruck && (
        <Modal
          title={`Add Maintenance - ${selectedTruck.truckNo}`}
          onClose={() => setShowMaintenanceModal(false)}
        >
          <MaintenanceForm
            truck={selectedTruck}
            onSave={saveMaintenance}
            onCancel={() => setShowMaintenanceModal(false)}
          />
        </Modal>
      )}
    </div>
  );
}
