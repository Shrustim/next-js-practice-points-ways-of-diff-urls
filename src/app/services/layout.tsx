"use client";

import Link from "next/link";
import { useState } from "react";

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [name, setName] = useState("");

  return (
    <div style={{ padding: 20 }}>
      <h2>Services Layout</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ padding: 8, marginBottom: 16 }}
      />

      <p>Typed value: {name}</p>

      <nav style={{ marginBottom: 20 }}>
        <Link href="/services/profile" style={{ marginRight: 12 }}>
        <button className="linkButtons" type="button">
          Profile</button>
        </Link>
        <Link href="/services/settings">
          <button className="linkButtons" type="button">
            Settings</button>
        </Link>
        <Link href="/services/errordemo">
          <button className="linkButtons" type="button">
            Error Demo</button>
        </Link>
      </nav>

      {children}
    </div>
  );
}