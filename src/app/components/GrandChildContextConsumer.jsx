// create a component called GrandChildContextConsumer.jsx
'use client'; 
import React, { useContext } from 'react';
import { CounterContext } from './CounterContext';
import './GrandChildContextConsumer.css';
import CoolDisplay from './CoolDisplay';

const GrandChildContextConsumer = () => {
    const value = useContext(CounterContext);
    console.log('GrandChildContextConsumer rendered with value:', value);

    return (
        <div className="grand-child">
            <h3>Grandchild Component</h3>
            <p>Current Counter Value from Context: 
            </p>
            <CoolDisplay value={value} />
        </div>
    );
}

export default GrandChildContextConsumer;
