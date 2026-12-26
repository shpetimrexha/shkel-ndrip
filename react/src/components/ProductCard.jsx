import { useState } from "react";
import { Badge, Button, Card, Form } from "react-bootstrap";
import { formatPrice } from "../formatPrice";

function ProductCard({ product, addToCart }) {
    const [size, setSize] = useState(product.sizes[0]);
    const selectId = "size" + product.id;

    return (
        <Card as="article" className="product-card h-100">
            {product.oldPrice !== null && <Badge bg="danger" className="sale-badge">Zbritje</Badge>}
            <Card.Img variant="top" className="product-image" src={product.image} alt={product.alt} />
            <Card.Body>
                <Card.Title as="h3" className="fs-6">{product.name}</Card.Title>
                <Card.Text>{product.description}</Card.Text>
                <p>
                    {product.oldPrice !== null && <del className="text-secondary me-2">{formatPrice(product.oldPrice)}</del>}
                    <strong>{formatPrice(product.price)}</strong>
                </p>
                <Form.Label htmlFor={selectId}>Madhësia:</Form.Label>
                <Form.Select
                    id={selectId}
                    className="mb-3"
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                >
                    {product.sizes.map((item) => (
                        <option key={item} value={item}>{item}</option>
                    ))}
                </Form.Select>
                <Button variant="dark" className="w-100" onClick={() => addToCart(product, size)}>
                    Shto në shportë
                </Button>
            </Card.Body>
        </Card>
    );
}

export default ProductCard;
