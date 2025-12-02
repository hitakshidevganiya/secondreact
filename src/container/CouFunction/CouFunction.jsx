import React, { useState } from 'react';
import Feesfunction from '../State/Feesfunction';

function CouFunction(props) {

    const [name , setName] = useState ('React JS');

    const handlename = () => {
        // console.log('rr');

        setName('UI/UX')
        
    }

    return (
        <div>
            <h1>Courses Function Based</h1>
            <h3>Course is : {name}</h3>

            <Feesfunction courseFees = {name} />

            <button onClick={handlename}>Change</button>
        </div>
    );
}

export default CouFunction;