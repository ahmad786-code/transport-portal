export const uid = () =>
  Math.random().toString(36).slice(2) + Date.now().toString(36);

export const today = () => new Date().toISOString().slice(0, 10);

export const toNum = (value) => Number(value || 0);

export const money = (value) =>
  new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(toNum(value));

export const buildInvoiceStatus = (totalAmount, paidAmount) => {
  const balance = Math.max(toNum(totalAmount) - toNum(paidAmount), 0);

  if (balance <= 0) return "Paid";
  if (toNum(paidAmount) > 0) return "Partial";
  return "Unpaid";
};
