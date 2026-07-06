'use client';
import {useState} from "react";

export default function VisitorsPage() {
    const [count, setCount] = useState(0);
  return (
    <div>
      <strong>Visitors</strong>
      <button onClick={() => setCount(count + 1)} className="primary"> + </button>
        <p>Number of visitors: {count}</p>
      <p>Another analytics tab, rendered independently inside the analytics slot.</p>
    </div>
  )
}