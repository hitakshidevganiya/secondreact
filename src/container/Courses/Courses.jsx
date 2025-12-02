import React, { Component } from 'react';
import Feesclass from '../State/Feesclass';

class Courses extends Component {

    constructor(props) {
        super(props);
        
        this.state = {
            name: 'React JS'
        }
    }

    handlename = () => {
        // console.log('rr');

        this.setState({
            name: 'UI/UX'
        })
        
    }
    

    render() {
        return (
            <div>
                <h1>Courses class base</h1>
                <h2>Course is : {this.state.name}</h2>

                <Feesclass courseFees = {this.state.name} />

                <button onClick={this.handlename}>Change</button>
            </div>
        );
    }
}

export default Courses;