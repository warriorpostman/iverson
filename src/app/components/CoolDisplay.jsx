// create a React component called CoolDisplay. It should render a single div with the className dynamic value, and it should take a prop called value which is rendered with in that div.
'use client';
import React from 'react';

import './CoolDisplay.css';

const CoolDisplay = ({ value }) => {
    // Setting key triggers re-render to 
    // trigger (bully) CSS animation to execute
    return (
        <div key={value} className="cool-display-value">
            {value}
        </div>
    );
}

export default CoolDisplay;
