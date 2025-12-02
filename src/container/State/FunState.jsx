import React from 'react';

function FunState(props) {
    return (
        <div>
            <h4>
                Our state: {
                    props.currentountry === 'India' ?
                        'Gujarat,Rajsthan' :
                        'Iowa,Idaho'
                }
            </h4>
        </div>
    );
}

export default FunState;