// create a component that accepts same props as StateWithProps but uses drilled props
import React from 'react';
import './StateWithDrilledProps.css';

const StateWithDrilledProps = (props) => {
    return (
        <div className="state-container state-with-drilled-props">
            <h2>State With Drilled Props</h2>
            <p>Receiving props from the parent component:</p>
            <h3>Sample introduction letter</h3>
            <p></p>
            <p>Dear {props.name}, </p>
            <p>We are please to invite you to join our 
                company working as a {props.occupation}. We hope you enjoy
                your time with us. You are {props.age} years old, which is a great age to 
                start a new career.
            </p>
            <p>Sincerely,
                Head Employee Liason
            </p>
        </div>
    );
};

export default StateWithDrilledProps;
