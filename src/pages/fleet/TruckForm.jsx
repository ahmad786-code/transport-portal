import { useState } from "react";
import { COMPANY_NAME } from "../../constants/company";
import { uid } from "../../utils/format";
import { Field, SelectField, FormActions } from "../../components/ui/FormFields";

export default function TruckForm({ onSave, onCancel }) {
  const [form, setForm] = useState({
    truckNo: "",
    trailerNo: "",
    ownerName: COMPANY_NAME,
    driverName: "",
    driverPhone: "",
    model: "",
    status: "Active",
  });

  const submit = (event) => {
    event.preventDefault();
    if (!form.truckNo.trim()) return;

    onSave({
      id: uid(),
      ...form,
      lastMaintenanceDate: "",
      nextMaintenanceDue: "",
      totalMaintenanceCost: 0,
    });
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Truck No" value={form.truckNo} onChange={(v) => setForm({ ...form, truckNo: v })} required />
        <Field label="Trailer No" value={form.trailerNo} onChange={(v) => setForm({ ...form, trailerNo: v })} />
        <Field label="Driver Name" value={form.driverName} onChange={(v) => setForm({ ...form, driverName: v })} />
        <Field label="Driver Phone" value={form.driverPhone} onChange={(v) => setForm({ ...form, driverPhone: v })} />
        <Field label="Model" value={form.model} onChange={(v) => setForm({ ...form, model: v })} />
        <SelectField
          label="Status"
          value={form.status}
          onChange={(v) => setForm({ ...form, status: v })}
          options={["Active", "On Trip", "Under Maintenance", "Inactive"]}
        />
      </div>

      <FormActions onCancel={onCancel} />
    </form>
  );
}
