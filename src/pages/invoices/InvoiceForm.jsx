import { useState } from "react";
import { uid, today, toNum, money, buildInvoiceStatus } from "../../utils/format";
import SummaryRow from "../../components/ui/SummaryRow";
import { Field, SelectField, FormActions } from "../../components/ui/FormFields";

export default function InvoiceForm({ trips, invoiceCount, onSave, onCancel }) {
  const [form, setForm] = useState({
    invoiceNo: `INV-${String(invoiceCount + 1).padStart(4, "0")}`,
    invoiceDate: today(),
    customerName: "",
    tripId: "",
    tripNo: "",
    truckNo: "",
    origin: "",
    destination: "",
    subtotal: "",
    otherCharges: "",
    discount: "",
    paidAmount: "",
    dueDate: "",
  });

  const totalAmount = toNum(form.subtotal) + toNum(form.otherCharges) - toNum(form.discount);
  const balanceAmount = Math.max(totalAmount - toNum(form.paidAmount), 0);

  const selectTrip = (tripId) => {
    const trip = trips.find((item) => item.id === tripId);

    if (!trip) {
      setForm({ ...form, tripId });
      return;
    }

    const subtotal = toNum(trip.importFreight) + toNum(trip.exportFreight) + toNum(trip.mtyBoxFreight);

    setForm({
      ...form,
      tripId: trip.id,
      tripNo: trip.tripNo,
      customerName: trip.customerName,
      truckNo: trip.truckNo,
      origin: trip.origin,
      destination: trip.destination,
      subtotal,
      paidAmount: trip.receivedAmount,
    });
  };

  const submit = (event) => {
    event.preventDefault();

    onSave({
      id: uid(),
      ...form,
      subtotal: toNum(form.subtotal),
      otherCharges: toNum(form.otherCharges),
      discount: toNum(form.discount),
      totalAmount,
      paidAmount: toNum(form.paidAmount),
      balanceAmount,
      status: buildInvoiceStatus(totalAmount, form.paidAmount),
    });
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Invoice No" value={form.invoiceNo} onChange={(v) => setForm({ ...form, invoiceNo: v })} />
        <Field label="Invoice Date" type="date" value={form.invoiceDate} onChange={(v) => setForm({ ...form, invoiceDate: v })} />
        <SelectField
          label="Select Road Trip"
          value={form.tripId}
          onChange={selectTrip}
          options={["", ...trips.map((trip) => trip.id)]}
          getLabel={(value) => {
            if (!value) return "Manual Invoice";
            const trip = trips.find((item) => item.id === value);
            return trip ? `${trip.tripNo} - ${trip.truckNo}` : value;
          }}
        />
        <Field label="Customer Name" value={form.customerName} onChange={(v) => setForm({ ...form, customerName: v })} />
        <Field label="Truck No" value={form.truckNo} onChange={(v) => setForm({ ...form, truckNo: v })} />
        <Field label="Trip No" value={form.tripNo} onChange={(v) => setForm({ ...form, tripNo: v })} />
        <Field label="Origin" value={form.origin} onChange={(v) => setForm({ ...form, origin: v })} />
        <Field label="Destination" value={form.destination} onChange={(v) => setForm({ ...form, destination: v })} />
        <Field label="Subtotal" type="number" value={form.subtotal} onChange={(v) => setForm({ ...form, subtotal: v })} />
        <Field label="Other Charges" type="number" value={form.otherCharges} onChange={(v) => setForm({ ...form, otherCharges: v })} />
        <Field label="Discount" type="number" value={form.discount} onChange={(v) => setForm({ ...form, discount: v })} />
        <Field label="Paid Amount" type="number" value={form.paidAmount} onChange={(v) => setForm({ ...form, paidAmount: v })} />
        <Field label="Due Date" type="date" value={form.dueDate} onChange={(v) => setForm({ ...form, dueDate: v })} />
      </div>

      <div className="rounded-2xl bg-slate-50 p-4">
        <SummaryRow label="Total Amount" value={money(totalAmount)} />
        <SummaryRow label="Balance Amount" value={money(balanceAmount)} strong />
      </div>

      <FormActions onCancel={onCancel} />
    </form>
  );
}
