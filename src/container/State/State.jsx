import React, { Component } from 'react';

class State extends Component {
    render() {
        return (
            <div>
                <h3>
                    Our State : {
                        this.props.currentCountry === 'India' ?
                            'Gujarat,Rajsthan' :
                            'Iowa,Idaho'

                    }
                </h3>
            </div>
        );
    }
}

export default State;