'use client';

import React, { memo, useState, Suspense } from 'react';
import MemoizedComponent from './MemoizedComponent';
import HeavyComputationComponent from './HeavyComputationComponent';
import CoolDisplay from './CoolDisplay';


export default function MemoParent() {
    const [counter, setCounter] = useState(0);
    const [heavyEnabled, setHeavyEnabled] = useState(true);

    return (
        <div className="state-container">
            <h2>Memo Parent</h2>
            <p>In this component, we demonstrate how memoization can speed up a computationally 
                expensive component. You won't need to use this in most business applications, 
                but for certain operations that have heavy computational cost, it can make your application
                snappier. Notice that when clicking the increment counter, there's a delay in the 
                increment being displayed. The HeavyComputationComponent takes a second to 
                render, but the memoized version of the component renders instantly, ONLY after the first render. 
                The DOM that's rendered is cached after the first render.</p>
            Counter: <CoolDisplay value={counter} />
            
            <button onClick={() => setCounter(counter + 1)}>Increment</button>
            <div>
                <input 
                    type="checkbox" 
                    value={heavyEnabled} 
                    onChange={() => setHeavyEnabled(!heavyEnabled)} 
                />  
                <label>Enable Heavy Component</label>
            </div>
            <MemoizedComponent num1={73} num2={49} name="memoized" />
            {heavyEnabled && 
                    <HeavyComputationComponent num1={73} num2={49} name="none" />
            }
        </div>
    );
}
