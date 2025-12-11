import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';


function StudentForm(props) {

    const [formData, setFormData] = useState({ name: '', dob: '', city: '' })
    const [allErrors, setAllErrors] = useState({})


    const handleChange = (e) => {
        console.log(e.target.value, { [e.target.name]: e.target.value });

        setFormData({ ...formData, [e.target.name]: e.target.value })

    }


    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);

        let errors = {}

        let formErr = false;

        if (formData.name === '') {
            errors.name = "Please enter Name";
            formErr = true;
        } else {

            let regRex = /^[a-zA-Z\s]+$/;

            if (regRex.test(formData.name)) {
                errors.name = "";
            } else {
                errors.name = "Please enter valid Name";
                formErr = true;
            }

        }


        if (formData.dob === '') {
            errors.dob = "Please enter Date";
            formErr = true;
        } else {
            // let curDate = new Date();
            // console.log(curDate);

            // let userDate = new Date(formData.dob);
            // console.log(userDate);

            if (new Date(formData.dob) >= new Date()) {
                errors.dob = "Please enter valid Date";
                formErr = true;
            } else {
                errors.dob = "";
            }

        }

        if (formData.city === '') {
            errors.city = "Please enter City";
            formErr = true;
        } else {
            errors.city = "";
        }

        setAllErrors(errors);


        if (!formErr) {
            setFormData({name: '', dob: '', city: ''});
            setAllErrors({});
            e.target.reset();
        }

        

    }

    console.log(allErrors);



    return (
        <Container>
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="name">
                    <Form.Label>Name:</Form.Label>
                    <Form.Control
                        type="text"
                        name='name'
                        placeholder="Enter name"
                        onChange={handleChange}
                        isInvalid={!!allErrors.name}
                        value={formData.name}
                        isValid={!allErrors.name && formData.name}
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
                        onChange={handleChange}
                        isInvalid={!!allErrors.dob} 
                        value={formData.dob}
                        isValid={!allErrors.dob && formData.dob}
                    />
                    <Form.Control.Feedback type="invalid">
                        {allErrors?.dob}
                    </Form.Control.Feedback>
                </Form.Group>
                <Form.Group className="mb-3" controlId="city">
                    <Form.Label>City:</Form.Label>
                    <Form.Select aria-label="city" name='city'  onChange={handleChange} isInvalid={!!allErrors.city} value={formData.city} isValid={!allErrors.city && formData.city}>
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