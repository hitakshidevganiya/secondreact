import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';

function StudentForm(props) {

    const [formData, setFormData] = useState({ name: '', dob: '', city: '' })
    const [allErrors, setAllErrors] = useState({})
    const [validated, setValidated] = useState(false);

    const handleChange = (e) => {
        console.log(e.target.value, { [e.target.name]: e.target.value });

        setFormData({ ...formData, [e.target.name]: e.target.value })

    }


    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);

        let errors = {}

        if (formData.name === '') {
            errors.name = "Please enter Name";
        } else {

            let regRex = /^[a-zA-Z\s]+$/;

            if (regRex.test(formData.name)) {
                errors.name = "";
            } else {
                errors.name = "Please enter valid Name";
            }

        }


        if (formData.dob === '') {
            errors.dob = "Please enter Date";
        } else {
            let curDate = new Date();
            console.log(curDate);

            let userDate = new Date(formData.dob);
            console.log(userDate);

            if (userDate >= curDate) {
                errors.dob = "Please enter valid Date";
            } else {
                errors.dob = "";
            }

        }

        if (formData.city === '') {
            errors.city = "Please enter City";
        } else {
            errors.city = "";
        }

        setAllErrors(errors);

        setValidated(true);

    }

    console.log(allErrors);



    return (
        <Container>
            <Form noValidate validated={validated} onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="name">
                    <Form.Label>Name:</Form.Label>
                    <Form.Control
                        type="text"
                        name='name'
                        placeholder="Enter name"
                        required
                        onChange={handleChange}
                    />
                    <Form.Control.Feedback type="invalid">
                        {allErrors?.name}
                    </Form.Control.Feedback>
                </Form.Group>
                <Form.Group className="mb-3" controlId="dob">
                    <Form.Label>Date of Birth:</Form.Label>
                    <Form.Control
                        type="date"
                        name='dob'
                        required
                        onChange={handleChange}
                    />
                    <Form.Control.Feedback type="invalid">
                        {allErrors?.dob}
                    </Form.Control.Feedback>
                </Form.Group>
                <Form.Group className="mb-3" controlId="city">
                    <Form.Select aria-label="city" name='city' required onChange={handleChange}>
                        <option value={''}>--Select City--</option>
                        <option value="Surat">Surat</option>
                        <option value="Ahmedabad">Ahmedabad</option>
                        <option value="Vapi">Vapi</option>
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">
                        {allErrors?.city}
                    </Form.Control.Feedback>
                </Form.Group>
                <Form.Control type='submit'></Form.Control>


            </Form>
        </Container>
    );
}

export default StudentForm;