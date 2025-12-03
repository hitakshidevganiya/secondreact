import React, { Component } from 'react';
import Feesclass from '../Fees/Feesclass';

class Courses extends Component {

    constructor(props) {
        super(props);
        
        this.state = {
            selCourse: ''
        } 

    }

    handleSelect = (e) => {
        
        this.setState({
            selCourse : e.target.value
        })
    }
    

    render() {
        return (
            <div>
                <select name="" id="" onChange={this.handleSelect}>
                    <option value="0">--Select Course--</option>
                    <option value="full_stack">Full Stack Devlopment</option>
                    <option value="uiux">UI/UX Designing</option>
                    <option value="graph">Graphics</option>
                    <option value="python">Python</option>
                </select>

                <Feesclass coursefees = {this.state.selCourse} />
            </div>
        );
    }
}

export default Courses;