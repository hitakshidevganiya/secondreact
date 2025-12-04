import React, { useEffect, useState } from 'react';

function Products(props) {

    const [data, setdata] = useState([]);

    useEffect(() => {
        fetchData()
    }, [])


    const fetchData = async () => {
        try {
            const response = await fetch("https://fakestoreapi.com/products");
            const Adata = await response.json();
            console.log(Adata);

            setdata(Adata)

        } catch (error) {
            console.log(error);
            
        }

    }
    

    return (
        <div>
            <h2>Fack Api Data</h2>
        </div>
    );
}

export default Products;