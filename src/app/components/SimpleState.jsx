'use client';

import React, { useState } from 'react';
import CoolDisplay from './CoolDisplay';

import './SimpleState.css';
import './StateComponent.css';


export default function SimpleState() {
    const [isOn, setIsOn] = useState(false);
    
    const toggle = () => {
        setIsOn(!isOn);
    };
    
    return (
        <div className='state-container simple-state'>
            <h2>Simple State Example</h2>
            <p>
              This component demonstrates use of <code>useState</code> to 
              manage a simple boolean state within local scope of the component. 
            </p>
                <div>
                  Current state value: <CoolDisplay value={isOn ? 'ON' : 'OFF'} />
                </div>
            <button onClick={toggle}>
                setState / useState
            </button>
        </div>
    );
}