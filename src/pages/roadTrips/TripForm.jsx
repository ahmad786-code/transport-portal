import { useState } from "react";
import { uid, today, toNum, money } from "../../utils/format";
import SummaryRow from "../../components/ui/SummaryRow";
import { Field, SelectField, TextArea, FormActions } from "../../components/ui/FormFields";

export default function TripForm({ trucks, onSave, onCancel }) {
  const [form, setForm] = useState({
    tripNo: `RT-${String(Date.now()).slice(-4)}`,
    date: today(),
    truckNo: trucks[0]?.truckNo || "",
    origin: "",
    destination: "",
    customerName: "",
    cargoDescription: "",
    containerNo: "",
    blNo: "",
    sealNo: "",
    weight: "",
    size: "40 FT",
    importFreight: "",
    exportFreight: "",
    mtyBoxFreight: "",
    brokerCommission: "",
    roundTripExpense: "",
    receivedAmount: "",
    paymentStatus: "Payment Awaited",
    remarks: "",
  });

  const totalFreight =
    toNum(form.importFreight) + toNum(form.exportFreight) + toNum(form.mtyBoxFreight);

  const balanceReceivable = Math.max(totalFreight - toNum(form.receivedAmount), 0);

  const profitLoss =
    totalFreight - toNum(form.brokerCommission) - toNum(form.roundTripExpense);

  const submit = (event) => {
    event.preventDefault();

    onSave({
      id: uid(),
      ...form,
      importFreight: toNum(form.importFreight),
      exportFreight: toNum(form.exportFreight),
      mtyBoxFreight: toNum(form.mtyBoxFreight),
      brokerCommission: toNum(form.brokerCommission),
      roundTripExpense: toNum(form.roundTripExpense),
      receivedAmount: toNum(form.receivedAmount),
      balanceReceivable,
      profitLoss,
    });
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Trip No" value={form.tripNo} onChange={(v) => setForm({ ...form, tripNo: v })} />
        <Field label="Date" type="date" value={form.date} onChange={(v) => setForm({ ...form, date: v })} />
        <SelectField label="Truck No" value={form.truckNo} onChange={(v) => setForm({ ...form, truckNo: v })} options={trucks.map((truck) => truck.truckNo)} />
        <Field label="Customer Name" value={form.customerName} onChange={(v) => setForm({ ...form, customerName: v })} />
        <Field label="Origin" value={form.origin} onChange={(v) => setForm({ ...form, origin: v })} />
        <Field label="Destination" value={form.destination} onChange={(v) => setForm({ ...form, destination: v })} />
        <Field label="Container No" value={form.containerNo} onChange={(v) => setForm({ ...form, containerNo: v })} />
        <Field label="BL No" value={form.blNo} onChange={(v) => setForm({ ...form, blNo: v })} />
        <Field label="Seal No" value={form.sealNo} onChange={(v) => setForm({ ...form, sealNo: v })} />
        <Field label="Weight" value={form.weight} onChange={(v) => setForm({ ...form, weight: v })} />
        <SelectField label="Size" value={form.size} onChange={(v) => setForm({ ...form, size: v })} options={["20 FT", "40 FT", "45 FT"]} />
        <SelectField
          label="Payment Status"
          value={form.paymentStatus}
          onChange={(v) => setForm({ ...form, paymentStatus: v })}
          options={["Payment Awaited", "Partial Payment", "Full Payment Received", "Disputed"]}
        />
        <Field label="Import Freight" type="number" value={form.importFreight} onChange={(v) => setForm({ ...form, importFreight: v })} />
        <Field label="Export Freight" type="number" value={form.exportFreight} onChange={(v) => setForm({ ...form, exportFreight: v })} />
        <Field label="MTY Box Freight" type="number" value={form.mtyBoxFreight} onChange={(v) => setForm({ ...form, mtyBoxFreight: v })} />
        <Field label="Broker Commission" type="number" value={form.brokerCommission} onChange={(v) => setForm({ ...form, brokerCommission: v })} />
        <Field label="Round Trip Expense" type="number" value={form.roundTripExpense} onChange={(v) => setForm({ ...form, roundTripExpense: v })} />
        <Field label="Received Amount" type="number" value={form.receivedAmount} onChange={(v) => setForm({ ...form, receivedAmount: v })} />
      </div>

      <TextArea label="Cargo Description" value={form.cargoDescription} onChange={(v) => setForm({ ...form, cargoDescription: v })} />
      <TextArea label="Remarks" value={form.remarks} onChange={(v) => setForm({ ...form, remarks: v })} />

      <div className="rounded-2xl bg-slate-50 p-4">
        <SummaryRow label="Total Freight" value={money(totalFreight)} />
        <SummaryRow label="Balance Receivable" value={money(balanceReceivable)} />
        <SummaryRow label="Estimated P&L" value={money(profitLoss)} strong />
      </div>

      <FormActions onCancel={onCancel} />
    </form>
  );
}
