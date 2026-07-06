"use client";

import { useState } from "react";

export default function ServicesTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  const [name, setName] = useState("");

  return (
    <div style={{ border: "1px solid #ccc", padding: 20 }}>
      <h2>Services Template</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ padding: 8, marginBottom: 16 }}
      />

      <p>Typed value: {name}</p>

      {children}
    </div>
  );
}