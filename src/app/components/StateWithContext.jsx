'use client';

import React, { useState } from 'react';
import './StateWithContext.css';    
import ChildComponent from './ChildComponent';
import { CounterContext } from './CounterContext';
import CoolDisplay from './CoolDisplay';

const StateWithContext = () => {
    // const { counterContext, incrementCounter } = useContext(CounterContext);

    // create a useState hook to manage the "local" counter value
    const [counterLocal, setCounterLocal] = useState(0);

    // const { incrementCounter } = React.useContext(CounterContext) || {};    

    const bumpCounter = () => {
        setCounterLocal(counterLocal + 1);
    };

    return (
        <div className="state-container state-with-context">
            <h2>State With Context</h2>
            <p>Local (aka state) Counter Value: 
                <CoolDisplay value={counterLocal} />
            </p>

            <p>NOTE: The above value is displayed with the useState hook, same as in the Simple State component! 
                Look below for how React Context is implemented to make the same value available in child 
                (and sibling components) without prop drilling.</p>
            <button onClick={() => {
                bumpCounter();
                // incrementCounter();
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