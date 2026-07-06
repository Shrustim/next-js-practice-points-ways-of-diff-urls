'use client'
import { NextPage } from 'next'
import { useRouter } from "next/navigation";

const BackButtonComponent: NextPage=() => {
    const router = useRouter();
    const handleback = () => {
        router.push("/products");
    }
  return <div>
    <button className="linkButtons" type="button" onClick={handleback}>Back to Products</button>
  </div>
}

export default BackButtonComponent