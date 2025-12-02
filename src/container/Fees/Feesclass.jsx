import React, { Component } from 'react';

class Feesclass extends Component {
    render() {
        return (
            <div>
                <h4>
                    {/* Course Fees is : {
                        this.props.courseFees === 'React JS' ?
                        '75000':
                        '70000'
                    } */}

                    {this.props.courseFees} Fees is : {
                        this.props.courseFees === 'React JS' ?
                            '75000' :
                            '70000'
                    }
                </h4>
            </div>
        );
    }
}

export default Feesclass;