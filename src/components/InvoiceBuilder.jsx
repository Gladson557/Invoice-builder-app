import React, { useEffect, useMemo, useRef, useState } from "react";
import html2pdf from "html2pdf.js";
import InvoiceForm from "./invoiceForm";
import InvoicePreview from "./invoicePreview";

const makeItem = () => ({
  id: crypto.randomUUID(),
  description: "",
  quantity: 1,
  rate: 0
});

export default function InvoiceBuilder() {
  const [from, setFrom] = useState({
    company: "Your Company Pvt Ltd",
    address: "Street, City, State - PIN",
    email: "you@company.com",
    phone: "+91-00000-00000"
  });

  const [client, setClient] = useState({
    name: "",
    address: "",
    email: "",
    phone: ""
  });

  const [invoiceMeta, setInvoiceMeta] = useState({
    number: `INV-${new Date().getFullYear()}-${String(
      Math.floor(Math.random() * 9999)
    ).padStart(4, "0")}`,
    date: new Date().toISOString().slice(0, 10)
  });

  const [items, setItems] = useState([makeItem()]);
  const [taxRate, setTaxRate] = useState(18); // %
  const [notes, setNotes] = useState("");

  // Load from localStorage once
  useEffect(() => {
    const raw = localStorage.getItem("invoice_builder_v1");
    if (!raw) return;
    try {
      const data = JSON.parse(raw);
      setFrom(data.from ?? from);
      setClient(data.client ?? client);
      setInvoiceMeta(data.invoiceMeta ?? invoiceMeta);
      setItems(data.items?.length ? data.items : [makeItem()]);
      setTaxRate(Number.isFinite(Number(data.taxRate)) ? Number(data.taxRate) : 18);
      setNotes(data.notes ?? "");
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist when anything changes
  useEffect(() => {
    localStorage.setItem(
      "invoice_builder_v1",
      JSON.stringify({ from, client, invoiceMeta, items, taxRate, notes })
    );
  }, [from, client, invoiceMeta, items, taxRate, notes]);

  const computed = useMemo(() => {
    const enriched = items.map((it) => ({
      ...it,
      amount: (Number(it.quantity) || 0) * (Number(it.rate) || 0)
    }));
    const subTotal = enriched.reduce((a, b) => a + b.amount, 0);
    const tax = subTotal * ((Number(taxRate) || 0) / 100);
    const total = subTotal + tax;
    return { enriched, subTotal, tax, total };
  }, [items, taxRate]);

  const printRef = useRef(null);
  const exportPDF = () => {
    const el = printRef.current;
    if (!el) return;
    html2pdf()
      .from(el)
      .set({
        margin: 8,
        filename: `${invoiceMeta.number || "invoice"}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
      })
      .save();
  };

  const resetAll = () => {
    setFrom({
      company: "Your Company Pvt Ltd",
      address: "Street, City, State - PIN",
      email: "you@company.com",
      phone: "+91-00000-00000"
    });
    setClient({ name: "", address: "", email: "", phone: "" });
    setInvoiceMeta({
      number: `INV-${new Date().getFullYear()}-${String(
        Math.floor(Math.random() * 9999)
      ).padStart(4, "0")}`,
      date: new Date().toISOString().slice(0, 10)
    });
    setItems([makeItem()]);
    setTaxRate(18);
    setNotes("");
  };

  return (
    <div className="max-w-6xl mx-auto bg-gray space-y-4">
      <div className="flex gap-2 justify-end print:hidden">
        <button onClick={resetAll} className="border px-3 py-2 rounded-lg hover:bg-gray-50">
          Reset
        </button>
        <button onClick={() => window.print()} className="border px-3 py-2 rounded-lg hover:bg-gray-50">
          Print
        </button>
        <button onClick={exportPDF} className="bg-black text-white px-3 py-2 rounded-lg">
          Export PDF
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <InvoiceForm
          from={from}
          setFrom={setFrom}
          client={client}
          setClient={setClient}
          invoiceMeta={invoiceMeta}
          setInvoiceMeta={setInvoiceMeta}
          items={items}
          setItems={setItems}
          taxRate={taxRate}
          setTaxRate={setTaxRate}
          notes={notes}
          setNotes={setNotes}
        />

        {/* PDF capture target */}
        <div ref={printRef}>
          <InvoicePreview
            from={from}
            client={client}
            invoiceMeta={invoiceMeta}
            computed={computed}
            notes={notes}
          />
        </div>
      </div>
    </div>
  );
}
