import { Badge, Container, Nav, Navbar } from "react-bootstrap";

function Header({ cartCount }) {
    return (
        <Navbar expand="lg" className="site-header" data-bs-theme="dark" sticky="top">
            <Container>
                <Navbar.Brand href="#produktet">
                    <img src="/images/logo.svg" alt="Shkel n'Drip" />
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="mainNavbar" aria-label="Hap menynë" />
                <Navbar.Collapse id="mainNavbar">
                    <Nav className="ms-auto">
                        <Nav.Link href="#produktet">Produktet</Nav.Link>
                        <Nav.Link href="#shporta">
                            Shporta <Badge bg="light" text="dark">{cartCount}</Badge>
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default Header;
