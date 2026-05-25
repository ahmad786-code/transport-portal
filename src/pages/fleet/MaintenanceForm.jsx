import { useState } from "react";
import { uid, today, toNum, money } from "../../utils/format";
import SummaryRow from "../../components/ui/SummaryRow";
import { Field, SelectField, TextArea, FormActions } from "../../components/ui/FormFields";

export default function MaintenanceForm({ truck, onSave, onCancel }) {
  const [form, setForm] = useState({
    date: today(),
    workshopName: "",
    maintenanceType: "Oil Change",
    odometerReading: "",
    partsChanged: "",
    labourCost: "",
    partsCost: "",
    invoiceNo: "",
    paymentStatus: "Unpaid",
    nextDueDate: "",
    remarks: "",
  });

  const totalCost = toNum(form.labourCost) + toNum(form.partsCost);

  const submit = (event) => {
    event.preventDefault();

    onSave({
      id: uid(),
      truckId: truck.id,
      truckNo: truck.truckNo,
      ...form,
      odometerReading: toNum(form.odometerReading),
      labourCost: toNum(form.labourCost),
      partsCost: toNum(form.partsCost),
      totalCost,
    });
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Date" type="date" value={form.date} onChange={(v) => setForm({ ...form, date: v })} />
        <Field label="Workshop Name" value={form.workshopName} onChange={(v) => setForm({ ...form, workshopName: v })} />
        <SelectField
          label="Maintenance Type"
          value={form.maintenanceType}
          onChange={(v) => setForm({ ...form, maintenanceType: v })}
          options={["Oil Change", "Tyre", "Engine Work", "Brake Work", "Suspension", "Electrical", "Body Work", "General Service", "Other"]}
        />
        <Field label="Odometer" type="number" value={form.odometerReading} onChange={(v) => setForm({ ...form, odometerReading: v })} />
        <Field label="Parts Cost" type="number" value={form.partsCost} onChange={(v) => setForm({ ...form, partsCost: v })} />
        <Field label="Labour Cost" type="number" value={form.labourCost} onChange={(v) => setForm({ ...form, labourCost: v })} />
        <Field label="Invoice No" value={form.invoiceNo} onChange={(v) => setForm({ ...form, invoiceNo: v })} />
        <SelectField
          label="Payment Status"
          value={form.paymentStatus}
          onChange={(v) => setForm({ ...form, paymentStatus: v })}
          options={["Paid", "Unpaid", "Partial"]}
        />
        <Field label="Next Due Date" type="date" value={form.nextDueDate} onChange={(v) => setForm({ ...form, nextDueDate: v })} />
      </div>

      <TextArea label="Parts Changed" value={form.partsChanged} onChange={(v) => setForm({ ...form, partsChanged: v })} />
      <TextArea label="Remarks" value={form.remarks} onChange={(v) => setForm({ ...form, remarks: v })} />

      <div className="rounded-2xl bg-slate-50 p-4">
        <SummaryRow label="Total Maintenance Cost" value={money(totalCost)} strong />
      </div>

      <FormActions onCancel={onCancel} />
    </form>
  );
}
