import React from "react";
import LineItemRow from "./LineItemRow";
import Card from "./UI/Card";
import Input from "./UI/Input";

export default function InvoiceForm({
  from, setFrom,
  client, setClient,
  invoiceMeta, setInvoiceMeta,
  items, setItems,
  taxRate, setTaxRate,
  notes, setNotes
}) {
  const addItem = () =>
    setItems((p) => [...p, { id: crypto.randomUUID(), description: "", quantity: 1, rate: 0 }]);

  const updateItem = (id, patch) =>
    setItems((p) => p.map((it) => (it.id === id ? { ...it, ...patch } : it)));

  const removeItem = (id) => setItems((p) => p.filter((it) => it.id !== id));

  return (
    <section className="space-y-4 print:hidden">
      <Card title="From (Your Business)">
        <Input label="Company" value={from.company}
               onChange={(e) => setFrom({ ...from, company: e.target.value })}/>
        <Input label="Email" value={from.email}
               onChange={(e) => setFrom({ ...from, email: e.target.value })}/>
        <Input label="Phone" value={from.phone}
               onChange={(e) => setFrom({ ...from, phone: e.target.value })}/>
        <Input label="Address" value={from.address}
               onChange={(e) => setFrom({ ...from, address: e.target.value })}/>
      </Card>

      <Card title="Bill To (Client)">
        <Input label="Client Name" value={client.name}
               onChange={(e) => setClient({ ...client, name: e.target.value })}/>
        <Input label="Email" value={client.email}
               onChange={(e) => setClient({ ...client, email: e.target.value })}/>
        <Input label="Phone" value={client.phone}
               onChange={(e) => setClient({ ...client, phone: e.target.value })}/>
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-gray-600">Address</span>
          <textarea
            className="border rounded-lg px-3 py-2 min-h-[40px]"
            value={client.address}
            onChange={(e) => setClient({ ...client, address: e.target.value })}
            placeholder="Street, City, State - PIN"
          />
        </label>
      </Card>

      <Card title="Invoice Details">
        <Input label="Invoice #" value={invoiceMeta.number}
               onChange={(e) => setInvoiceMeta({ ...invoiceMeta, number: e.target.value })}/>
        <Input label="Invoice Date" type="date" value={invoiceMeta.date}
               onChange={(e) => setInvoiceMeta({ ...invoiceMeta, date: e.target.value })}/>
        <Input label="Tax Rate (%)" type="number" value={taxRate}
               onChange={(e) => setTaxRate(Number(e.target.value || 0))}/>
      </Card>

      <Card title="Line Items">
        <div className="hidden md:grid grid-cols-12 gap-2 text-sm font-medium text-gray-500 mb-1">
          <div className="col-span-6">Description</div>
          <div className="col-span-2 text-right">Qty</div>
          <div className="col-span-2 text-right">Unit Rate</div>
          <div className="col-span-2 text-right">Amount</div>
        </div>

        <div className="space-y-2">
          {items.map((it) => (
            <LineItemRow
              key={it.id}
              item={it}
              updateItem={updateItem}
              removeItem={removeItem}
            />
          ))}
        </div>

        <button onClick={addItem} className="mt-2 border px-3 py-2 rounded-lg hover:bg-gray-50">
          + Add Item
        </button>
      </Card>

      <Card title="Notes (Optional)">
        <textarea
          className="w-full border rounded-lg px-3 py-2 min-h-[100px]"
          placeholder="Payment terms, bank details, or notes..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </Card>
    </section>
  );
}
