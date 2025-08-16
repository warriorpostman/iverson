// create a component that accepts same props as StateWithProps but uses drilled props
import React from 'react';
import './StateWithDrilledProps.css';

const StateWithDrilledProps = (props) => {
    return (
        <div className="state-container state-with-drilled-props">
            <h2>State With Drilled Props</h2>
            <p>In this component, we receive name, occupation, and age via properties (aka "props") 
                from the parent component:
            </p>
            <h3>Sample introduction letter</h3>
            <p>
                Dear <em>{props.name}</em>,
                <br /><br />
                We are please to invite you to join our 
                company working as a <em>{props.occupation}</em>. We hope you enjoy
                your time with us. You are <em>{props.age}</em> years old, which is a great age to 
                start a new career.
                <br /><br />
                Sincerely,
                Head Employee Liason
            </p>
        </div>
    );
};

export default StateWithDrilledProps;
