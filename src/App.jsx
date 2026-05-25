import { useState } from "react";
import AppLayout from "./components/layout/AppLayout";
import DashboardPage from "./pages/DashboardPage";
import FleetPage from "./pages/fleet/FleetPage";
import RoadTripsPage from "./pages/roadTrips/RoadTripsPage";
import InvoicesPage from "./pages/invoices/InvoicesPage";
import {
  seedTrucks,
  seedMaintenance,
  seedTrips,
  seedInvoices,
  seedPayments,
} from "./data/mockData";
import { uid, today, toNum, buildInvoiceStatus } from "./utils/format";


export default function App() {
  const [activePage, setActivePage] = useState("dashboard");

  const [trucks, setTrucks] = useState(seedTrucks);
  const [maintenances, setMaintenances] = useState(seedMaintenance);
  const [trips, setTrips] = useState(seedTrips);
  const [invoices, setInvoices] = useState(seedInvoices);
  const [payments, setPayments] = useState(seedPayments);
  const [selectedInvoiceId, setSelectedInvoiceId] = useState(seedInvoices[0]?.id || "");

  const createInvoiceFromTrip = (trip) => {
    const subtotal =
      toNum(trip.importFreight) + toNum(trip.exportFreight) + toNum(trip.mtyBoxFreight);

    const paidAmount = toNum(trip.receivedAmount);
    const balanceAmount = Math.max(subtotal - paidAmount, 0);

    const invoice = {
      id: uid(),
      invoiceNo: `INV-${String(invoices.length + 1).padStart(4, "0")}`,
      invoiceDate: today(),
      customerName: trip.customerName,
      tripId: trip.id,
      tripNo: trip.tripNo,
      truckNo: trip.truckNo,
      origin: trip.origin,
      destination: trip.destination,
      subtotal,
      otherCharges: 0,
      discount: 0,
      totalAmount: subtotal,
      paidAmount,
      balanceAmount,
      status: buildInvoiceStatus(subtotal, paidAmount),
      dueDate: "",
    };

    setInvoices((prev) => [invoice, ...prev]);
    setSelectedInvoiceId(invoice.id);
    setActivePage("invoices");
  };

  return (
    <AppLayout activePage={activePage} setActivePage={setActivePage}>
      {activePage === "dashboard" && (
        <DashboardPage
          trucks={trucks}
          maintenances={maintenances}
          trips={trips}
          invoices={invoices}
        />
      )}

      {activePage === "fleet" && (
        <FleetPage
          trucks={trucks}
          setTrucks={setTrucks}
          maintenances={maintenances}
          setMaintenances={setMaintenances}
        />
      )}

      {activePage === "roadTrips" && (
        <RoadTripsPage
          trucks={trucks}
          trips={trips}
          setTrips={setTrips}
          createInvoiceFromTrip={createInvoiceFromTrip}
        />
      )}

      {activePage === "invoices" && (
        <InvoicesPage
          trips={trips}
          invoices={invoices}
          setInvoices={setInvoices}
          payments={payments}
          setPayments={setPayments}
          selectedInvoiceId={selectedInvoiceId}
          setSelectedInvoiceId={setSelectedInvoiceId}
        />
      )}
    </AppLayout>
  );
}
