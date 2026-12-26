import { Button } from "react-bootstrap";
import { formatPrice } from "../formatPrice";

function Cart({ cart, removeFromCart }) {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <aside id="shporta" className="cart-box p-4">
            <h2 className="fs-5">Shporta</h2>
            {cart.length === 0
                ? <p className="mb-0">Nuk ka produkte në shportë. Shto një produkt nga lista.</p>
                : (
                    <>
                        {cart.map((item) => (
                            <div key={item.key} className="mb-3">
                                <p className="mb-1">
                                    <strong>{item.name}</strong><br />
                                    Madhësia {item.size}, {item.quantity} x {formatPrice(item.price)}
                                </p>
                                <Button
                                    variant="outline-dark"
                                    size="sm"
                                    onClick={() => removeFromCart(item.key)}
                                    aria-label={"Largo " + item.name}
                                >
                                    Largo
                                </Button>
                            </div>
                        ))}
                        <p className="fw-bold mb-0">Totali: {formatPrice(total)}</p>
                    </>
                )
            }
        </aside>
    );
}

export default Cart;
