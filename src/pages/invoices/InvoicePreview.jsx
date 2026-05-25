import { COMPANY_NAME } from "../../constants/company";
import Info from "../../components/ui/Info";
import SummaryRow from "../../components/ui/SummaryRow";
import { money } from "../../utils/format";

export default function InvoicePreview({ invoice }) {
  return (
    <div className="print-area rounded-3xl border border-slate-200 bg-white p-5">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
            Invoice
          </p>
          <h2 className="text-2xl font-black">{COMPANY_NAME}</h2>
          <p className="mt-1 text-sm text-slate-500">
            Fleet, Road Trip & Logistics Services
          </p>
        </div>

        <div className="rounded-2xl bg-slate-950 p-4 text-white">
          <p className="text-sm text-slate-300">Invoice No</p>
          <p className="text-xl font-black">{invoice.invoiceNo}</p>
        </div>
      </div>

      <div className="grid gap-4 border-b border-slate-200 py-5 sm:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Bill To
          </p>
          <p className="mt-1 text-lg font-black">{invoice.customerName}</p>
          <p className="text-sm text-slate-500">Customer / Payer</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Info label="Date" value={invoice.invoiceDate} />
          <Info label="Due Date" value={invoice.dueDate || "-"} />
          <Info label="Truck No" value={invoice.truckNo} />
          <Info label="Trip No" value={invoice.tripNo || "-"} />
        </div>
      </div>

      <div className="py-5">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-3 py-3">Description</th>
              <th className="px-3 py-3 text-right">Amount</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-t border-slate-100">
              <td className="px-3 py-3">
                Road Trip: {invoice.origin} → {invoice.destination}
              </td>
              <td className="px-3 py-3 text-right font-bold">
                {money(invoice.subtotal)}
              </td>
            </tr>

            <tr className="border-t border-slate-100">
              <td className="px-3 py-3">Other Charges</td>
              <td className="px-3 py-3 text-right font-bold">
                {money(invoice.otherCharges)}
              </td>
            </tr>

            <tr className="border-t border-slate-100">
              <td className="px-3 py-3">Discount</td>
              <td className="px-3 py-3 text-right font-bold">
                - {money(invoice.discount)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="ml-auto max-w-sm space-y-2 rounded-2xl bg-slate-50 p-4">
        <SummaryRow label="Total Amount" value={money(invoice.totalAmount)} />
        <SummaryRow label="Paid Amount" value={money(invoice.paidAmount)} />
        <SummaryRow label="Balance" value={money(invoice.balanceAmount)} strong />
      </div>

      <div className="mt-10 grid grid-cols-2 gap-8 text-sm">
        <div className="border-t border-slate-300 pt-2">Prepared By</div>
        <div className="border-t border-slate-300 pt-2">Authorized Signature</div>
      </div>
    </div>
  );
}
