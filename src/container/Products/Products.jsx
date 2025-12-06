import React, { useEffect, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';

function Products(props) {

    const [productData, setProductdDta] = useState([]);
    const [search, setSearch] = useState('');

    const getData = async () => {
        const response = await fetch("https://fakestoreapi.com/products")
        const data = await response.json();

        setProductdDta(data)
    }

    useEffect(() => {
        getData()
    }, [])

    console.log(productData);

    const handlefilter = () => {

        const fData = productData.filter((v) => v.title === search);
        console.log(fData);

        return (
            fData
        )

    }

    const finalData = handlefilter();

    console.log(finalData);

    console.log(search);



    return (
        <Container>
            <Row>

                <h2 style={{ textAlign: 'center', marginBottom: '2rem', marginTop: '1rem' }}>PRODUCTS</h2>

                <Form>
                    <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                        <Form.Label>Search</Form.Label>
                        <Form.Control type="text" placeholder="search" onChange={(e) => setSearch(e.target.value)} />
                    </Form.Group>
                </Form>

                {
                    productData.length === 0 ?
                        <p>Loading</p> :
                        productData.map((v, i) => (
                            <Col lg="4">
                                <Card style={{ marginBottom: '2rem' }}>
                                    <Card.Img style={{ height: '20rem', objectFit: 'contain' }} variant="top" src={v.image} />
                                    <Card.Body>
                                        <Card.Title>
                                            {
                                                v.title.length > 21 ?
                                                    v.title.substring(0, 22) + '...' :
                                                    v.title
                                            }
                                        </Card.Title>
                                        <Card.Text>
                                            {v.price}
                                        </Card.Text>
                                        <Button variant="primary">Add To Card</Button>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))
                }
            </Row>
        </Container>
    );
}

export default Products;