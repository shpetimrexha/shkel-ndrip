import { useEffect, useState } from "react";
import { Alert, Col, Container, Row } from "react-bootstrap";
import Header from "./components/Header";
import ProductFilters from "./components/ProductFilters";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
import "./App.css";

const categories = ["Bluza", "Këmisha", "Hoodie", "Pulovra", "Xhaketa", "Pantallona", "Atlete", "Aksesorë"];

function App() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [cart, setCart] = useState([]);

    // Produktet merren një herë, pas renderimit të parë.
    useEffect(() => {
        fetch("/products.json")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Produktet nuk u ngarkuan. Rifreskoni faqen.");
                }

                return response.json();
            })
            .then((data) => {
                setProducts(data);
            })
            .catch((error) => {
                setError(error.message);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    const searchText = search.trim().toLowerCase();
    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.name.toLowerCase().includes(searchText)
            || product.category.toLowerCase().includes(searchText);
        const matchesCategory = category === "" || product.category === category;

        return matchesSearch && matchesCategory;
    });

    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    function addToCart(product, size) {
        const key = product.id + "-" + size;
        const existingItem = cart.find((item) => item.key === key);

        // State nuk ndryshohet drejtpërdrejt: krijojmë gjithmonë array të ri.
        if (existingItem) {
            setCart(cart.map((item) => (
                item.key === key ? createCartItem(product, size, item.quantity + 1) : item
            )));
        } else {
            const newCart = cart.slice();
            newCart.push(createCartItem(product, size, 1));
            setCart(newCart);
        }
    }

    function createCartItem(product, size, quantity) {
        return {
            key: product.id + "-" + size,
            name: product.name,
            price: product.price,
            size: size,
            quantity: quantity
        };
    }

    function removeFromCart(key) {
        setCart(cart.filter((item) => item.key !== key));
    }

    function clearFilters() {
        setSearch("");
        setCategory("");
    }

    return (
        <>
            <Header cartCount={cartCount} />
            <Container as="main" id="produktet" className="py-4">
                <h1 className="mb-4">Produktet</h1>
                <Row className="g-4">
                    <Col xs={12} lg={8}>
                        <ProductFilters
                            search={search}
                            setSearch={setSearch}
                            category={category}
                            setCategory={setCategory}
                            categories={categories}
                            clearFilters={clearFilters}
                        />
                        {loading && <p>Duke i ngarkuar produktet...</p>}
                        {error !== "" && <Alert variant="danger">{error}</Alert>}
                        {!loading && error === "" && (
                            <ProductList products={filteredProducts} addToCart={addToCart} />
                        )}
                    </Col>
                    <Col xs={12} lg={4}>
                        <Cart cart={cart} removeFromCart={removeFromCart} />
                    </Col>
                </Row>
            </Container>
            <Footer />
        </>
    );
}

export default App;
