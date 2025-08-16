// Create a React component called UseRefComponent. It should contain a single div, with a few children: a child div with that is instrumented to be accessed via a useRef hook, a p element with some text explaining that I'm demonstrating how useRef works, and a function which manipulates the div and expands it's size.
'use client';
import React, { useRef } from 'react';

const UseRefComponent = () => {
    const divRef = useRef(null);

    const expandDiv = () => {
        if (divRef.current && divRef.current.style.width !== '200px') {
            divRef.current.style.width = '200px';
        } else {
            divRef.current.style.width = '50px';
        }
    };
    console.log("UseRefComponent is rendering at: " + Date.now() 
    + ". This won't run when the expandDiv is clicked");

    return (
        <div className="state-container">
            <p>
                This component demonstrates how <code>useRef</code> works in React. When you click 
                expandDiv, it directly adjusts the DOM element width, bypassing the 
                React rendering lifecycle.
            </p>
            <button onClick={expandDiv}>Resize DIV element</button>
            <div ref={divRef} style={{ width: '100px', height: '100px', backgroundColor: 'lightblue' }} />
        </div>
    );
};

export default UseRefComponent;
