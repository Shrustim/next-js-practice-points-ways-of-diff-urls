"use client";
import Link from "next/link";
import { useState } from 'react'
interface Props {
  children: React.ReactNode
}
const Layout = ({children}: Props) => {
  const [input, setInput] = useState('');
  return <div>
    <h4>Notification layout</h4>
    <input type="text" value={input} onChange={(e) => setInput(e.target.value)} />
    <p>Input value: {input}</p>
    {children}
  </div>
}

export default Layout