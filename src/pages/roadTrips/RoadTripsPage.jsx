import { useState } from "react";
import PageHeader from "../../components/ui/PageHeader";
import StatusBadge from "../../components/ui/StatusBadge";
import Info from "../../components/ui/Info";
import Modal from "../../components/ui/Modal";
    
import { money } from "../../utils/format";
import TripForm from "./TripForm";
import TripDetail from "./TripDetail";
import { inputClass, buttonPrimary } from "../../components/ui/buttonStyle";

export default function RoadTripsPage({ trucks, trips, setTrips, createInvoiceFromTrip }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [selectedTripId, setSelectedTripId] = useState(trips[0]?.id || "");
  const [showTripModal, setShowTripModal] = useState(false);

  const filteredTrips = trips.filter((trip) => {
    const text = `${trip.tripNo} ${trip.truckNo} ${trip.origin} ${trip.destination} ${trip.customerName}`.toLowerCase();
    const matchQuery = text.includes(query.toLowerCase());
    const matchStatus = status === "All" || trip.paymentStatus === status;
    return matchQuery && matchStatus;
  });

  const selectedTrip =
    trips.find((trip) => trip.id === selectedTripId) || filteredTrips[0] || null;

  const saveTrip = (trip) => {
    setTrips((prev) => [trip, ...prev]);
    setSelectedTripId(trip.id);
    setShowTripModal(false);
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title="Road Trips"
        subtitle="Truck-wise trips, route, freight, expense, balance and P&L."
        action={
          <button onClick={() => setShowTripModal(true)} className={buttonPrimary} type="button">
            Add Trip
          </button>
        }
      />

      <div className="grid gap-3 md:grid-cols-[1fr_240px]">
        <input
          className={inputClass}
          placeholder="Search trip, truck, route or customer..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />

        <select
          className={inputClass}
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          <option>All</option>
          <option>Payment Awaited</option>
          <option>Partial Payment</option>
          <option>Full Payment Received</option>
          <option>Disputed</option>
        </select>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.25fr_0.75fr]">
        <section className="rounded-3xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="grid gap-3 md:hidden">
            {filteredTrips.map((trip) => (
              <button
                key={trip.id}
                onClick={() => setSelectedTripId(trip.id)}
                className={`rounded-2xl border p-4 text-left ${
                  selectedTrip?.id === trip.id
                    ? "border-slate-950 bg-slate-50"
                    : "border-slate-100 bg-white"
                }`}
                type="button"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-lg font-black">{trip.truckNo}</p>
                    <p className="text-sm text-slate-500">
                      {trip.origin} → {trip.destination}
                    </p>
                  </div>
                  <StatusBadge value={trip.paymentStatus} />
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Info label="Customer" value={trip.customerName} />
                  <Info label="Balance" value={money(trip.balanceReceivable)} />
                  <Info label="Expense" value={money(trip.roundTripExpense)} />
                  <Info label="P&L" value={money(trip.profitLoss)} />
                </div>
              </button>
            ))}
          </div>

          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Trip</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Truck</th>
                  <th className="px-4 py-3">Route</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Balance</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredTrips.map((trip) => (
                  <tr
                    key={trip.id}
                    onClick={() => setSelectedTripId(trip.id)}
                    className="cursor-pointer border-t border-slate-100 hover:bg-slate-50"
                  >
                    <td className="px-4 py-3 font-black">{trip.tripNo}</td>
                    <td className="px-4 py-3">{trip.date}</td>
                    <td className="px-4 py-3 font-bold">{trip.truckNo}</td>
                    <td className="px-4 py-3">{trip.origin} → {trip.destination}</td>
                    <td className="px-4 py-3">{trip.customerName}</td>
                    <td className="px-4 py-3 font-bold">{money(trip.balanceReceivable)}</td>
                    <td className="px-4 py-3"><StatusBadge value={trip.paymentStatus} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <TripDetail selectedTrip={selectedTrip} onCreateInvoice={createInvoiceFromTrip} />
      </div>

      {showTripModal && (
        <Modal title="Add Road Trip" onClose={() => setShowTripModal(false)}>
          <TripForm trucks={trucks} onSave={saveTrip} onCancel={() => setShowTripModal(false)} />
        </Modal>
      )}
    </div>
  );
}
