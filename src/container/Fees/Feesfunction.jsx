import React from 'react';

function Feesfunction({coursefees}) {
    console.log(coursefees);

    let feesData = {
        full_stack: "$500",
        uiux: "$250",
        graph: "$300",
        python: "$400"
    }

    console.log(feesData,coursefees, feesData[coursefees]);
    
    
    return (
        <div>
            <h3>Course Fees is : {feesData[coursefees]}</h3>
        </div>
    );
}

export default Feesfunction;
