import React, { Component } from 'react';

class Count extends Component {

    constructor(props) {
        super(props);
        
        this.state = {
            count: 0
        }

    }

    handleDec = () => {
        this.setState({
            count: this.state.count - 1
        })
    }

    handlInc = () => {
        this.setState({
            count: this.state.count + 1
        })
    }
    

    render() {
        return (
            <div>
                <button disabled={this.state.count === 0} onClick={this.handleDec}>-</button>
                <span>{this.state.count}</span>
                <button disabled={this.state.count === 5} onClick={this.handlInc}>+</button>
            </div>
        );
    }
}

export default Count;