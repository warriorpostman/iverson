import React from 'react';
import './ChildComponent.css';
import GrandChildContextConsumer from './GrandChildContextConsumer';

const ChildComponent = ({ children }) => {
    return (
        <div className="child-component">
            <h3>Child Component </h3>
            <p>
                This is just a child component with no funny business, or state management logic, 
                or any real responsibilities other than to render some static content, HTML markup,
                HTML markup, and any children that were passed as props.
            </p>
            {children}
            <p>
                Below is a grandchild component that consumes the CounterContext:
            </p>
            <GrandChildContextConsumer />
        </div>
    );
}

export default ChildComponent;
