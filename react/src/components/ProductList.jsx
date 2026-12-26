import { Col, Row } from "react-bootstrap";
import ProductCard from "./ProductCard";

function ProductList({ products, addToCart }) {
    if (products.length === 0) {
        return <p>Asnjë produkt nuk përputhet. Ndrysho kërkimin ose pastro filtrat.</p>;
    }

    return (
        <Row className="g-4">
            {products.map((product) => (
                <Col key={product.id} xs={12} md={6} xl={4}>
                    <ProductCard product={product} addToCart={addToCart} />
                </Col>
            ))}
        </Row>
    );
}

export default ProductList;
