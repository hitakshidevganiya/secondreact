import React, { Component } from 'react';

class Passclass extends Component {

    constructor(props) {
        super(props);

        this.state = {
            pass: true
        }

    }
    render() {

        return (
            <div>
                <input type={this.state.pass ? 'password' : 'text'} />
                <button onClick={() => this.setState(!this.state.pass)}>
                    {
                        this.state.pass ? <i class="fa-solid fa-eye"></i> :
                            <i class="fa-solid fa-eye-slash"></i>
                    }
                </button>
            </div>
        );
    }
}

export default Passclass;