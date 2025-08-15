'use client';

import React, { useState } from 'react';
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
            <p>The state (value) is currently: {isOn ? 'ON' : 'OFF'}</p>
            <button onClick={toggle}>
                setState / useState
            </button>
        </div>
    );
}