import React from 'react';

const HeavyComputationComponent = ({ num1, num2, name }) => {
    let result = 0; //BigInt(0);
    console.time('compute' + name);
    // for (let i = 0; i < 1000 * 1000 * 1000; i++) {
    for (let i = 0; i < 1000 * 1000; i++) {

        result += num1 * num2;
        // const stepVal = Math.pow(i, num2);
        // result = result + BigInt(stepVal);
    }
    console.timeEnd('compute' + name);
    const resultStr = result.toString();
    const resLength = resultStr.length;

    return (
        <div className="state-container">
            <h2>Heavy Computation Component (name="{name}")</h2>
            <div>num1: {num1}</div>
            <div>num2: {num2}</div>

            <div style={{maxWidth: '400px', overflow: 'wrap' }}>
                Computationally expensive result (str length): {resLength}
                <br />
                Computationally expensive result: {
                resultStr.slice(0,25) + "..." +
                resultStr.slice(resLength - 25, resultStr.length - 1)
                }
            </div>
        </div>
    );
};

export default HeavyComputationComponent;
