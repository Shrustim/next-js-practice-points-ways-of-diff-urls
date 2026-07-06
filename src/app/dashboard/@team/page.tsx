'use client';
import {useState} from "react";
export default function TeamRootPage() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <strong>Team Overview</strong>
        <button onClick={() => setCount(count + 1)} className="primary"> + </button>
        <p>Number of team members: {count}</p>
      <p>Root content for the team slot.</p>
    </div>
  )
}