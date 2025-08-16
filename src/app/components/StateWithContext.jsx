'use client';

import React, { useState } from 'react';
import './StateWithContext.css';    
import ChildComponent from './ChildComponent';
import { CounterContext } from './CounterContext';
import CoolDisplay from './CoolDisplay';

const StateWithContext = () => {
    // create a useState hook to manage the "local" counter value
    const [counterLocal, setCounterLocal] = useState(0);

    const bumpCounter = () => {
        setCounterLocal(counterLocal + 1);
    };

    return (
        <div className="state-container state-with-context">
            <h2>State With Context</h2>
            <div>Local (aka state) Counter Value: 
                <CoolDisplay value={counterLocal} />
            </div>

            <p className="react-explainer">
                NOTE: The above value is displayed with the <code>useState</code> hook, 
                same as in the Simple State component. Below, we've instrumented the 
                <code>useContext</code> hook to make the same value available in child 
                (and sibling components) <em>without</em> prop drilling.</p>
            <button onClick={() => {
                bumpCounter();
            }}>
                Add 1 to Counter
            </button>
            <CounterContext value={counterLocal}>
                <ChildComponent>
                    <p>static content passed as <code>children</code> followed by another React component (GrandChild etc).</p>
                </ChildComponent>
            </CounterContext>
        </div>
    );
}

export default StateWithContext;