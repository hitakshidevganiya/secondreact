import React, { Component } from 'react';

class Feesclass extends Component {

    render() {

        console.log(this.props.coursefees);
        

        let feesData = {
            full_stack: "$500",
            uiux: "$250",
            graph: "$300",
            python: "$400"
        }

        return (
            <div>
                <h3>{feesData[this.props.coursefees]}</h3>
            </div>
        );
    }
}

export default Feesclass;