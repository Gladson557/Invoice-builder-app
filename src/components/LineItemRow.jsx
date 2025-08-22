import React from "react";

export default function LineItemRow({ item, updateItem, removeItem }) {
  const amount = (Number(item.quantity) || 0) * (Number(item.rate) || 0);

  return (
    <div className="grid grid-cols-12 gap-2 items-center">
      <input
        className="col-span-6 border rounded-lg px-3 py-2"
        placeholder="Description"
        value={item.description}
        onChange={(e) => updateItem(item.id, { description: e.target.value })}
      />
      <input
        className="col-span-2 border rounded-lg px-3 py-2 text-right"
        type="number"
        min="0"
        value={item.quantity}
        onChange={(e) => updateItem(item.id, { quantity: Number(e.target.value) })}
      />
      <input
        className="col-span-2 border rounded-lg px-3 py-2 text-right"
        type="number"
        min="0"
        step="0.01"
        value={item.rate}
        onChange={(e) => updateItem(item.id, { rate: Number(e.target.value) })}
      />
      <div className="col-span-1 text-right text-sm">{amount.toFixed(2)}</div>
      <button
        onClick={() => removeItem(item.id)}
        className="col-span-1 text-red-600 justify-self-end"
        title="Remove item"
      >
        ✕
      </button>
    </div>
  );
}
