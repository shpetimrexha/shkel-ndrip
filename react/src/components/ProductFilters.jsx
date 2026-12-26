import { Button, Col, Form, Row } from "react-bootstrap";

// Fushat janë "controlled inputs": vlerat i ruan App me useState.
function ProductFilters({ search, setSearch, category, setCategory, categories, clearFilters }) {
    return (
        <Form className="bg-light p-3 mb-4" onSubmit={(e) => e.preventDefault()}>
            <Row className="g-3">
                <Col xs={12} md={6}>
                    <Form.Label htmlFor="search">Kërko:</Form.Label>
                    <Form.Control
                        type="text"
                        id="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="p.sh. hoodie"
                    />
                </Col>
                <Col xs={12} md={6}>
                    <Form.Label htmlFor="category">Kategoria:</Form.Label>
                    <Form.Select
                        id="category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="">Të gjitha</option>
                        {categories.map((item) => (
                            <option key={item} value={item}>{item}</option>
                        ))}
                    </Form.Select>
                </Col>
                <Col xs={12}>
                    <Button variant="outline-dark" onClick={clearFilters}>Pastro filtrat</Button>
                </Col>
            </Row>
        </Form>
    );
}

export default ProductFilters;
