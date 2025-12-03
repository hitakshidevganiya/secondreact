import React, { useState } from 'react';

const CountFun = () => {

    const [count, setCount] = useState(0)

    const handleDec = () => {
        
        setCount(count - 1);

    }

    const handlInc = () => {
        setCount(count + 1);
    }

    return (
        <div>
            <button disabled={count === 0} onClick={handleDec}>-</button>
            <span>{count}</span>
            <button disabled={count === 5} onClick={handlInc}>+</button>
        </div>
    );
};

export default CountFun;