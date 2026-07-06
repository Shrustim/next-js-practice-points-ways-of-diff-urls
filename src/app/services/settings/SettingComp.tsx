"use client";
import { FunctionComponent } from "react";
import {useState} from 'react'
const SettingComp: FunctionComponent = () => {
    const [input, setInput] = useState('');

    return ( 
        <div>
            <h6>Settings</h6>
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} />
            <p>Input value: {input}</p>
        </div>
    );
}
 
export default SettingComp;