import { useState } from "react";
import { uid, today, toNum, money } from "../../utils/format";
import SummaryRow from "../../components/ui/SummaryRow";
import { Field, SelectField, TextArea, FormActions } from "../../components/ui/FormFields";

export default function PaymentForm({ invoice, onSave, onCancel }) {
  const [form, setForm] = useState({
    paymentDate: today(),
    paymentMethod: "Cash",
    receivedAmount: "",
    instrumentNo: "",
    bank: "",
    remarks: "",
  });

  const submit = (event) => {
    event.preventDefault();

    onSave({
      id: uid(),
      invoiceId: invoice.id,
      invoiceNo: invoice.invoiceNo,
      customerName: invoice.customerName,
      ...form,
      receivedAmount: toNum(form.receivedAmount),
    });
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="rounded-2xl bg-slate-50 p-4">
        <SummaryRow label="Invoice Balance" value={money(invoice.balanceAmount)} strong />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Payment Date" type="date" value={form.paymentDate} onChange={(v) => setForm({ ...form, paymentDate: v })} />
        <SelectField label="Payment Method" value={form.paymentMethod} onChange={(v) => setForm({ ...form, paymentMethod: v })} options={["Cash", "Bank Transfer", "Cheque", "JazzCash / Easypaisa", "Other"]} />
        <Field label="Received Amount" type="number" value={form.receivedAmount} onChange={(v) => setForm({ ...form, receivedAmount: v })} />
        <Field label="Cheque / Instrument No" value={form.instrumentNo} onChange={(v) => setForm({ ...form, instrumentNo: v })} />
        <Field label="Bank" value={form.bank} onChange={(v) => setForm({ ...form, bank: v })} />
      </div>

      <TextArea label="Remarks" value={form.remarks} onChange={(v) => setForm({ ...form, remarks: v })} />

      <FormActions onCancel={onCancel} />
    </form>
  );
}
