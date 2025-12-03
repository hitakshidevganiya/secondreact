import React, { useState } from 'react';
import Feesfunction from '../Fees/Feesfunction';

function CouFunction(props) {

    const [selCourse, setSelCourse] = useState('')

    const handleSelect = (e) => {
        console.log('hhh', e.target.value);

        setSelCourse(e.target.value)
    }

    return (
        <div>
            <select name="" id="" onChange={handleSelect}>
                <option value="0">--Select Course--</option>
                <option value="full_stack">Full Stack Devlopment</option>
                <option value="uiux">UI/UX Designing</option>
                <option value="graph">Graphics</option>
                <option value="python">Python</option>
            </select>

            <Feesfunction coursefees = {selCourse} />
        </div>
    );
}

export default CouFunction;