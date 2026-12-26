import { Container } from "react-bootstrap";

function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="site-footer text-white text-center py-4 mt-5">
            <Container>
                <p className="mb-0">&copy; {year} Shkel n'Drip. Projekt studentor, FIEK.</p>
            </Container>
        </footer>
    );
}

export default Footer;
