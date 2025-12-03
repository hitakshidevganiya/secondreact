import React, { Component } from 'react';

class Timer extends Component {

    constructor(props) {
        super(props);

        console.log("1.constructor");
        
        
        this.state = {
            time: new Date()
        }

    }

    tick = () => {
        // console.log("tick");

        this.setState({
            time: new Date()
        })
        
    }


    componentDidMount = () => {
        
        console.log("3. componentDidMount");

        
        setInterval(this.tick, 1000)

    }

    componentDidUpdate = () => {
        console.log("5. componentDidUpdate");
        
    }
    
    render() {

        console.log("2/4.render");
        
        return (
            <div>
                {
                    this.state.time.toLocaleTimeString()
                }
            </div>
        );
    }
}

export default Timer;