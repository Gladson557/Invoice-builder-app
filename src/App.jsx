import React from "react";
import InvoiceBuilder from "./components/InvoiceBuilder";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Invoice Builder</h1>
      <InvoiceBuilder />
    </div>
  );
}
