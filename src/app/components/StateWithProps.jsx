// create a component that accepts 3 props: name, age, and occupation
import React from 'react';
import './StateWithProps.css';
import StateWithDrilledProps from './StateWithDrilledProps';

const StateWithProps = ({ name, age, occupation }) => {
    return (
        <div className="state-container state-with-props">
            <h2>State With Props</h2>
            <p>Name: {name}</p>
            <p>Age: {age}</p>
            <p>Occupation: {occupation}</p>
            <StateWithDrilledProps 
                name={name} 
                age={age} 
                occupation={occupation}
            />
        </div>
    );
};

export default StateWithProps;