import React from 'react';

function Feesfunction(props) {
    return (
        <div>
            <h4>
                {/* Course Fees is : {
                    props.courseFees === 'React JS' ?
                        '75000' :
                        '70000'
                } */}

                {props.courseFees} Fees is : {
                    props.courseFees === 'React JS' ?
                        '75000' :
                        '70000'
                }
            </h4>
        </div>
    );
}

export default Feesfunction;