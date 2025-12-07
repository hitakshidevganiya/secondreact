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
    const [sort, setSort] = useState('')

    const getData = async () => {
        const response = await fetch("https://fakestoreapi.com/products")
        const data = await response.json();

        setProductdDta(data);

        let uCat = []
        data.map((v) => {
            if (!uCat.includes(v.category)) {
                uCat.push(v.category)
            }
        })
    }

     useEffect(() => {
        getData()
    }, [])

    console.log(productData);

    console.log(search);

    const handlefilter = () => {

        let fData = [];

        fData = productData.filter((v) =>
            v.title.toLowerCase().includes(search.toLowerCase()) ||
            v.description.toLowerCase().includes(search.toLowerCase()) ||
            v.price.toString().includes(search)
        );

        if (sort === 'lh') {
            fData = fData.sort((a, b) => a.price - b.price)
        } else if (sort === 'hl') {
            fData = fData.sort((a, b) => b.price - a.price)
        } else if (sort === 'az') {
            fData = fData.sort((a, b) => a.title.localeCompare(b.title))
        } else if (sort === 'za') {
            fData = fData.sort((a, b) => b.title.localeCompare(a.title))
        }

        console.log(fData);

        return fData;


    }

    const finalData = handlefilter();
    console.log(finalData);

    return (
        <Container>
            <Row>

                <h2 style={{ textAlign: 'center', marginBottom: '2rem', marginTop: '1rem' }}>PRODUCTS</h2>

                <Form>
                    <Form.Group className="mb-3" style={{ display: 'flex', gap: '2rem' }} controlId="exampleForm.ControlInput1">

                        <Form.Control type="text" placeholder="search" onChange={(e) => setSearch(e.target.value)} />

                        <Form.Select aria-label="Default select example" onChange={(e) => setSort(e.target.value)} >
                            <option>--Select Sort--</option>
                            <option value="lh">Price: Low To High</option>
                            <option value="hl">Price: High To Low</option>
                            <option value='az'>Title: A To Z</option>
                            <option value='za'>Title: Z To A</option>
                        </Form.Select>

                    </Form.Group>
                </Form>

                {
                    productData.length === 0 ?
                        <p>Loading</p> :
                        finalData.map((v, i) => (
                            <Col lg="4">
                                <Card style={{ marginBottom: '2rem' }}>
                                    <Card.Img style={{ height: '20rem', objectFit: 'contain' }} variant="top" src={v.image} />
                                    <Card.Body>
                                        <Card.Title>
                                            {
                                                v.title.length > 20 ?
                                                    v.title.substring(0, 21) + '...' :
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
                        )
                    )
                }
            </Row>
        </Container>
    );
}

export default Products;