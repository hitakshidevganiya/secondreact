import React, { Component } from 'react';

class Timer extends Component {

    //1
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

    //3
    componentDidMount = () => {
        
        console.log("3. componentDidMount");

        
        this.timeRef = setInterval(this.tick, 1000)

    }

    //5
    componentDidUpdate = (prevProps, prevState) => {
        console.log("5. componentDidUpdate");

        console.log("Previous value", prevState.time);

        console.log("Current value", this.state.time);
        
        
    }

    //6
    componentWillUnmount = () => {
        console.log("6. componentWillUnmount");

        clearInterval(this.timeRef)
        
    }
    
    //2   //4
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