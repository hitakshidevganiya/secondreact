import React, { useState } from 'react';
import FunState from '../State/FunState';

function Funcountry(props) {

    const [name, setName] = useState('India');
    const [population, setPopulation] = useState('178 Billion');

    const handlecountry = () => {
        console.log('hhh');

        setName('USA')
        setPopulation('86 Billion')
    }

    return (
        <div>
            <h1>Function based Component</h1>
            <h2>My Country is : {name}</h2>
            <p>Our Population is : {population}</p>

            <FunState currentountry = {name} />

            <button onClick={handlecountry}>Change</button>
        </div>
    );
}

export default Funcountry;