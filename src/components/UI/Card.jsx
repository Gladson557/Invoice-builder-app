import React from "react";

export default function Card({ title, children }) {
  return (
    <div className="bg-white rounded-xl shadow border p-4">
      {title && <h3 className="font-semibold mb-2">{title}</h3>}
      <div className="space-y-3">{children}</div>
    </div>
  );
}
