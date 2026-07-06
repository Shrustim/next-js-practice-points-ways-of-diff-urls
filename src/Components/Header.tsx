'use client'
import { FunctionComponent } from "react";
import Link from "next/link";
import { usePathname } from 'next/navigation'
import "./Header.css";
const Header: FunctionComponent = () => {
    const pathname = usePathname()
    return ( 
        <div style={{display:"flex"}}>
            <h1>logo</h1>
            <Link href="/"><button className={pathname== "/" ? "linkButtonsActive" :"linkButtons"} type="button">Home</button></Link>
             <Link href="/login"><button className={pathname== "/login" ? "linkButtonsActive" :"linkButtons"} type="button">Login</button></Link>
             <Link href="/demomodal"><button className={pathname== "/demomodal" ? "linkButtonsActive" :"linkButtons"} type="button">Demo Modal</button></Link>
            <Link href="/services"><button className={pathname?.includes("/services") ? "linkButtonsActive" :"linkButtons"} type="button">Services</button></Link>
            <Link href="/notification"><button className={pathname== "/notification" ? "linkButtonsActive" :"linkButtons"} type="button">Notification</button></Link>
            <Link href="/products"><button className={pathname== "/products" ? "linkButtonsActive" :"linkButtons"} type="button">Products</button></Link>
             <Link href="/dashboard"><button className={pathname?.includes("/dashboard") ? "linkButtonsActive" :"linkButtons"} type="button">Dashboard</button></Link>
            
            <Link href="/workspace/user-summary"><button className={pathname?.includes("/workspace") ? "linkButtonsActive" :"linkButtons"} type="button">Workspace</button></Link>
        </div>
     );
}
 
export default Header;