import React, { forwardRef } from "react";

const currency = (n) =>
  (Number(n) || 0).toLocaleString(undefined, {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2
  });

const InvoicePreview = forwardRef(({ from, client, invoiceMeta, computed, notes }, _ref) => {
  return (
    <section className="bg-white rounded-xl shadow p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-semibold">INVOICE</h2>
          <p className="text-sm text-gray-600">{from.company}</p>
          <p className="text-sm text-gray-600 whitespace-pre-line">{from.address}</p>
          <p className="text-sm text-gray-600">
            {[from.email, from.phone].filter(Boolean).join(" • ")}
          </p>
        </div>
        <div className="text-sm">
          <p>
            <span className="text-gray-500">Invoice #:</span>{" "}
            <span className="font-medium">{invoiceMeta.number}</span>
          </p>
          <p>
            <span className="text-gray-500">Date:</span>{" "}
            <span className="font-medium">{invoiceMeta.date}</span>
          </p>
        </div>
      </div>

      {/* Bill To */}
      <div className="mt-6">
        <h3 className="text-sm font-medium text-gray-500">Bill To</h3>
        <p className="font-medium">{client.name || "Client Name"}</p>
        <p className="text-sm text-gray-600 whitespace-pre-line">{client.address}</p>
        <p className="text-sm text-gray-600">
          {[client.email, client.phone].filter(Boolean).join(" • ")}
        </p>
      </div>

      {/* Items */}
      <table className="w-full mt-6 text-sm">
        <thead>
          <tr className="text-gray-500 border-b">
            <th className="text-left pb-2">Description</th>
            <th className="text-right pb-2 w-24">Qty</th>
            <th className="text-right pb-2 w-32">Unit Rate</th>
            <th className="text-right pb-2 w-36">Amount</th>
          </tr>
        </thead>
        <tbody>
          {computed.enriched.map((it) => (
            <tr key={it.id} className="border-b">
              <td className="py-2">{it.description || "Item"}</td>
              <td className="py-2 text-right">{Number(it.quantity) || 0}</td>
              <td className="py-2 text-right">{currency(it.rate)}</td>
              <td className="py-2 text-right">{currency(it.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div className="mt-6 flex justify-end">
        <div className="w-72 space-y-1 text-sm">
          <div className="flex justify-between border-b py-1">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-medium">{currency(computed.subTotal)}</span>
          </div>
          <div className="flex justify-between border-b py-1">
            <span className="text-gray-600">Tax</span>
            <span className="font-medium">{currency(computed.tax)}</span>
          </div>
          <div className="flex justify-between font-semibold py-2">
            <span>Total</span>
            <span>{currency(computed.total)}</span>
          </div>
        </div>
      </div>

      {notes && (
        <div className="mt-6">
          <h4 className="text-sm font-medium text-gray-500">Notes</h4>
          <p className="text-sm text-gray-700 whitespace-pre-line">{notes}</p>
        </div>
      )}
    </section>
  );
});

export default InvoicePreview;
