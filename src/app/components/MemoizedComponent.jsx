'use client'

import React from 'react';
import HeavyComputationComponent from './HeavyComputationComponent';

const MemoizedComponent = React.memo(({ num1, num2, name }) => {
    return (
        <HeavyComputationComponent num1={num1} num2={num2} name="memoized" />
    );
});

export default MemoizedComponent;