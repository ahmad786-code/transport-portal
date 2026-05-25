import { useMemo } from "react";
 
import StatCard from "../components/ui/StatCard";
import StatusBadge from "../components/ui/StatusBadge";
import Info from "../components/ui/Info";
import PageHeader from "../components/ui/PageHeader";
import { money, toNum } from "../utils/format";
 
export default function DashboardPage({ trucks, maintenances, trips, invoices }) {
  const stats = useMemo(() => {
    const maintenanceExpense = maintenances.reduce(
      (sum, item) => sum + toNum(item.totalCost),
      0
    );

    const totalReceivable = invoices.reduce(
      (sum, item) => sum + toNum(item.balanceAmount),
      0
    );

    const tripProfit = trips.reduce(
      (sum, item) => sum + toNum(item.profitLoss),
      0
    );

    return [
      { label: "Total Trucks", value: trucks.length },
      {
        label: "On Road Trips",
        value: trucks.filter((item) => item.status === "On Trip").length,
      },
      {
        label: "Under Maintenance",
        value: trucks.filter((item) => item.status === "Under Maintenance").length,
      },
      { label: "Total Road Trips", value: trips.length },
      { label: "Receivable", value: money(totalReceivable) },
      { label: "Maintenance Cost", value: money(maintenanceExpense) },
      { label: "Estimated P&L", value: money(tripProfit - maintenanceExpense) },
      {
        label: "Payment Awaited",
        value: trips.filter((item) => item.paymentStatus !== "Full Payment Received")
          .length,
      },
    ];
  }, [trucks, maintenances, trips, invoices]);

  return (
    <div className="space-y-4">
      <PageHeader
        title="Dashboard"
        subtitle="Mobile-first static dashboard for fleet, road trips, invoice and payment tracking."
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.label} label={item.label} value={item.value} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <h3 className="text-base font-black">Recent Road Trips</h3>

          <div className="mt-4 space-y-3">
            {trips.slice(0, 4).map((trip) => (
              <div
                key={trip.id}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-black">{trip.truckNo}</p>
                    <p className="text-sm text-slate-500">
                      {trip.origin} → {trip.destination}
                    </p>
                  </div>
                  <StatusBadge value={trip.paymentStatus} />
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  <Info label="Customer" value={trip.customerName} />
                  <Info label="Balance" value={money(trip.balanceReceivable)} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <h3 className="text-base font-black">Fleet Status</h3>

          <div className="mt-4 space-y-3">
            {trucks.map((truck) => (
              <div
                key={truck.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-3"
              >
                <div>
                  <p className="font-black">{truck.truckNo}</p>
                  <p className="text-sm text-slate-500">Driver: {truck.driverName}</p>
                </div>
                <StatusBadge value={truck.status} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
