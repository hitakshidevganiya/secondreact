import React, { useState } from 'react';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';

function Test1(props) {

    const [name, setName] = useState('');
    const [nameErr, setNameErr] = useState('');

    const [dateOfBir, setdateOfBir] = useState('');
    const [DOBErr, setDOBErr] = useState('');
    
    const [selectCity, setselectCity] = useState('');
    const [cityErr, setCityErr] = useState('');


    const handlesubmit = () => {

        event.preventDefault()

        console.log(name);

        console.log(dateOfBir);

        console.log(selectCity);

        console.log('hhh');

        if (name === '') {
            setNameErr("Please enter valid name");
        } else {
            setNameErr("");
        } 
        

        if (dateOfBir === '') {
            setDOBErr("Please enter date of Birthday")
        } else {
            let curDate = new Date();
            console.log(curDate);

            let userDate = new Date(dateOfBir);
            console.log(userDate);
            
            
            if (userDate >= curDate) {
                setDOBErr("Please enter valid date of Birthday")
            } else {
                setDOBErr("");
            }
            
            
        }

        if (selectCity === "") {
            setCityErr("Please select city")
        } else {
            setCityErr("");
        }

    }


    return (
        <div>
            <Form onSubmit={handlesubmit}>

                <Form.Group className="mb-3" controlId="exampleForm.ControlInput1" >
                    <Form.Label>Name:</Form.Label>
                    <Form.Control type="text" placeholder="Enter Name" onChange={(e) => setName(e.target.value)} />
                    <span style={{ color: 'red' }}>{nameErr}</span>
                </Form.Group>

                <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                    <Form.Label>DOB:</Form.Label>
                    <Form.Control type="date" onChange={(e) => setdateOfBir(e.target.value)} />
                    <span style={{ color: 'red' }}>{DOBErr}</span>
                </Form.Group>

                <Form.Label>City:</Form.Label >
                <Form.Select aria-label="Default select example" onChange={(e) => setselectCity(e.target.value)}>
                    <option value="">--Select City--</option>
                    <option value="surat">Surat</option>
                    <option value="navasari">Navasari</option>
                    <option value="vapi">Vapi</option>
                    <option value="bharuch">Bharuch</option>
                    <option value="rajakot">Rajakot</option>
                </Form.Select>
                <span style={{ color: 'red' }}>{cityErr}</span>

                <br></br>

                <Button as="input" type="submit" value="Submit" />

            </Form>

            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Date of Birthday</th>
                        <th>City</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>{name}</td>
                        <td>{dateOfBir}</td>
                        <td>{selectCity}</td>
                    </tr>
                </tbody>
            </Table>
        </div>
    );
}

export default Test1;