import React, { Component } from 'react';
import State from '../State/State';

class Country extends Component {

    constructor(props) {
        super(props);
        
        this.state = {
            name: 'India',
            population: '178 Billion'
        }

    }

    handlecountry = () => {
        console.log('hhhh');
        
        this.setState({
            name: 'USA',
            population: '86 Billion'
        })
    }
    

    render() {
        return (
            <div>
                <h1>Class Base Component</h1>
                <h2>My Country is : {this.state.name}</h2>
                <p>Our Population is : {this.state.population}</p>

                <State currentCountry = {this.state.name} />

                <button onClick={this.handlecountry}>Change</button>

            </div>
        );
    }
}

export default Country;