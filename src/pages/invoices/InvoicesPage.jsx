import { useState } from "react";
import PageHeader from "../../components/ui/PageHeader";
import StatusBadge from "../../components/ui/StatusBadge";
import Info from "../../components/ui/Info";
import EmptyState from "../../components/ui/EmptyState";
import Modal from "../../components/ui/Modal";
import { inputClass, buttonPrimary, buttonSecondary } from "../../components/ui/buttonStyle";
import { money, toNum, buildInvoiceStatus } from "../../utils/format";
import InvoicePreview from "./InvoicePreview";
import InvoiceForm from "./InvoiceForm";
import PaymentForm from "./PaymentForm";

export default function InvoicesPage({
  trips,
  invoices,
  setInvoices,
  payments,
  setPayments,
  selectedInvoiceId,
  setSelectedInvoiceId,
}) {
  const [query, setQuery] = useState("");
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const filteredInvoices = invoices.filter((invoice) => {
    const text = `${invoice.invoiceNo} ${invoice.customerName} ${invoice.truckNo} ${invoice.status}`.toLowerCase();
    return text.includes(query.toLowerCase());
  });

  const selectedInvoice =
    invoices.find((invoice) => invoice.id === selectedInvoiceId) ||
    filteredInvoices[0] ||
    null;

  const invoicePayments = selectedInvoice
    ? payments.filter((payment) => payment.invoiceId === selectedInvoice.id)
    : [];

  const saveInvoice = (invoice) => {
    setInvoices((prev) => [invoice, ...prev]);
    setSelectedInvoiceId(invoice.id);
    setShowInvoiceModal(false);
  };

  const savePayment = (payment) => {
    setPayments((prev) => [payment, ...prev]);

    setInvoices((prev) =>
      prev.map((invoice) => {
        if (invoice.id !== payment.invoiceId) return invoice;

        const paidAmount = toNum(invoice.paidAmount) + toNum(payment.receivedAmount);
        const balanceAmount = Math.max(toNum(invoice.totalAmount) - paidAmount, 0);

        return {
          ...invoice,
          paidAmount,
          balanceAmount,
          status: buildInvoiceStatus(invoice.totalAmount, paidAmount),
        };
      })
    );

    setShowPaymentModal(false);
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title="Invoice & Payment Portal"
        subtitle="Customer invoices, received payments and balance tracking."
        action={
          <button onClick={() => setShowInvoiceModal(true)} className={buttonPrimary} type="button">
            Add Invoice
          </button>
        }
      />

      <input
        className={inputClass}
        placeholder="Search invoice, customer, truck or status..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      <div className="grid gap-4 xl:grid-cols-[0.85fr_1.15fr]">
        <section className="rounded-3xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="space-y-3">
            {filteredInvoices.map((invoice) => (
              <button
                key={invoice.id}
                onClick={() => setSelectedInvoiceId(invoice.id)}
                className={`w-full rounded-2xl border p-4 text-left ${
                  selectedInvoice?.id === invoice.id
                    ? "border-slate-950 bg-slate-50"
                    : "border-slate-100 bg-white"
                }`}
                type="button"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-black">{invoice.invoiceNo}</p>
                    <p className="text-sm text-slate-500">{invoice.customerName}</p>
                  </div>
                  <StatusBadge value={invoice.status} />
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Info label="Truck" value={invoice.truckNo} />
                  <Info label="Total" value={money(invoice.totalAmount)} />
                  <Info label="Paid" value={money(invoice.paidAmount)} />
                  <Info label="Balance" value={money(invoice.balanceAmount)} />
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          {selectedInvoice ? (
            <>
              <div className="no-print mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-xl font-black">{selectedInvoice.invoiceNo}</h3>
                  <p className="text-sm text-slate-500">{selectedInvoice.customerName}</p>
                </div>

                <div className="flex gap-2">
                  <button onClick={() => setShowPaymentModal(true)} className={buttonSecondary} type="button">
                    Add Payment
                  </button>

                  <button onClick={() => window.print()} className={buttonPrimary} type="button">
                    Print
                  </button>
                </div>
              </div>

              <InvoicePreview invoice={selectedInvoice} />

              <div className="no-print mt-5">
                <h4 className="font-black">Payment History</h4>

                <div className="mt-3 space-y-3">
                  {invoicePayments.length === 0 && <EmptyState text="No payment received yet." />}

                  {invoicePayments.map((payment) => (
                    <div
                      key={payment.id}
                      className="rounded-2xl border border-slate-100 bg-slate-50 p-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-black">{money(payment.receivedAmount)}</p>
                          <p className="text-sm text-slate-500">
                            {payment.paymentMethod} - {payment.paymentDate}
                          </p>
                        </div>
                        <p className="text-sm font-bold text-slate-600">
                          {payment.instrumentNo || "-"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <EmptyState text="No invoice selected." />
          )}
        </section>
      </div>

      {showInvoiceModal && (
        <Modal title="Add Invoice" onClose={() => setShowInvoiceModal(false)}>
          <InvoiceForm
            trips={trips}
            invoiceCount={invoices.length}
            onSave={saveInvoice}
            onCancel={() => setShowInvoiceModal(false)}
          />
        </Modal>
      )}

      {showPaymentModal && selectedInvoice && (
        <Modal
          title={`Add Payment - ${selectedInvoice.invoiceNo}`}
          onClose={() => setShowPaymentModal(false)}
        >
          <PaymentForm
            invoice={selectedInvoice}
            onSave={savePayment}
            onCancel={() => setShowPaymentModal(false)}
          />
        </Modal>
      )}
    </div>
  );
}
