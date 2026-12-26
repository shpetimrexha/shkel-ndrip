// Faqja Shporta: lista, totali, kodi i zbritjes, forma dhe historiku i porosive.

const days = ["e diel", "e hënë", "e martë", "e mërkurë", "e enjte", "e premte", "e shtunë"];
const months = ["janar", "shkurt", "mars", "prill", "maj", "qershor", "korrik", "gusht", "shtator", "tetor", "nëntor", "dhjetor"];

let discountPercent = 0;

// ---------- Llogaritjet ----------

function getProduct(id) {
    return products.find(function(product) {
        return product.id === id;
    });
}

function getSubtotal() {
    return getCart().reduce(function(sum, item) {
        return sum + getProduct(item.id).price * item.quantity;
    }, 0);
}

function isHomeDelivery() {
    return document.querySelector("#deliveryHome").checked;
}

function getDeliveryPrice(subtotal) {
    if (!isHomeDelivery() || subtotal > freeDeliveryLimit) {
        return 0;
    }

    return deliveryCost;
}

function getTotal() {
    const subtotal = getSubtotal();
    const discount = subtotal * discountPercent / 100;

    return subtotal - discount + getDeliveryPrice(subtotal);
}

// Shton ditë te data e sotme dhe kthen p.sh. "e hënë, 28 dhjetor".
function getDateText(daysToAdd) {
    const date = new Date();
    date.setDate(date.getDate() + daysToAdd);

    // Të dielën nuk ka dërgesa, prandaj kalon për të hënën.
    if (date.getDay() === 0) {
        date.setDate(date.getDate() + 1);
    }

    return days[date.getDay()] + ", " + date.getDate() + " " + months[date.getMonth()];
}

function getArrivalText() {
    if (isHomeDelivery()) {
        return "Arrin " + getDateText(3) + ".";
    }

    return "Gati në dyqan " + getDateText(1) + ".";
}

// ---------- Shfaqja ----------

function showSummary() {
    const subtotal = getSubtotal();

    $("#subtotal").text(formatPrice(subtotal));
    $("#discount").text("-" + formatPrice(subtotal * discountPercent / 100));
    $("#deliveryPrice").text(formatPrice(getDeliveryPrice(subtotal)));
    $("#total").text(formatPrice(getTotal()));
    $("#deliveryDate").text(getArrivalText());
}

function showCart() {
    const cart = getCart();

    if (cart.length === 0) {
        $("#cartContent").hide();
        $("#emptyCart").show();
        return;
    }

    $("#emptyCart").hide();
    $("#cartContent").show();
    $("#cartTable").empty();

    cart.forEach(function(item, index) {
        const product = getProduct(item.id);

        $("#cartTable").append(`
            <tr>
                <td>
                    <div class="cart-product">
                        <img src="${product.image}" alt="">
                        <span><strong>${product.name}</strong><br>Madhësia ${item.size}</span>
                    </div>
                </td>
                <td>${formatPrice(product.price)}</td>
                <td>
                    <div class="quantity">
                        <button type="button" class="minus-button" value="${index}" aria-label="Ule sasinë e ${product.name}">-</button>
                        <span>${item.quantity}</span>
                        <button type="button" class="plus-button" value="${index}" aria-label="Rrite sasinë e ${product.name}">+</button>
                    </div>
                </td>
                <td>${formatPrice(product.price * item.quantity)}</td>
                <td><button type="button" class="remove-button" value="${index}" aria-label="Largo ${product.name}">Largo</button></td>
            </tr>
        `);
    });

    showSummary();
}

// ---------- Porositë e ruajtura në Local Storage ----------

function getOrders() {
    const savedOrders = localStorage.getItem("orders");

    if (savedOrders === null) {
        return [];
    }

    return JSON.parse(savedOrders);
}

// Kthen datën dhe orën e tanishme, p.sh. "24 dhjetor 2026, 18:05".
function getCurrentDateText() {
    const date = new Date();
    let minutes = date.getMinutes();

    if (minutes < 10) {
        minutes = "0" + minutes;
    }

    return date.getDate() + " " + months[date.getMonth()] + " " + date.getFullYear()
        + ", " + date.getHours() + ":" + minutes;
}

// Emri, telefoni dhe adresa nuk ruhen, sepse janë të dhëna personale.
function saveOrder(orderedItems) {
    const orders = getOrders();
    let delivery = "Në dyqan";

    if (isHomeDelivery()) {
        delivery = "Në adresë";
    }

    orders.push({
        number: orders.length + 1,
        date: getCurrentDateText(),
        items: orderedItems,
        delivery: delivery,
        total: getTotal()
    });

    localStorage.setItem("orders", JSON.stringify(orders));
}

function showOrders() {
    const orders = getOrders();

    $("#ordersTable").empty();

    if (orders.length === 0) {
        $("#ordersSection").hide();
        return;
    }

    $("#ordersSection").show();

    // prepend() e vendos porosinë më të re në krye të tabelës.
    orders.forEach(function(order) {
        $("#ordersTable").prepend(`
            <tr>
                <td>${order.number}</td>
                <td>${order.date}</td>
                <td>${order.items.join("<br>")}</td>
                <td>${order.delivery}</td>
                <td>${formatPrice(order.total)}</td>
            </tr>
        `);
    });
}

// ---------- Validimi ----------

function checkName() {
    const name = document.querySelector("#name").value.trim();

    if (name.length < 3) {
        return showFieldError("name", "Shkruani emrin dhe mbiemrin, së paku 3 karaktere.");
    }

    return showFieldError("name", "");
}

function checkPhone() {
    const phone = document.querySelector("#phone").value;
    const allowed = "0123456789+ ";
    let digits = 0;

    // Kalojmë nëpër çdo karakter dhe numërojmë shifrat.
    for (const character of phone) {
        if (!allowed.includes(character)) {
            return showFieldError("phone", "Numri mund të ketë vetëm shifra, hapësira dhe +.");
        }

        if (character !== " " && character !== "+") {
            digits++;
        }
    }

    if (digits < 9) {
        return showFieldError("phone", "Shkruani së paku 9 shifra, p.sh. 044 123 456.");
    }

    return showFieldError("phone", "");
}

function checkCity() {
    // Për marrje në dyqan nuk duhet qytet as adresë.
    if (isHomeDelivery() && document.querySelector("#city").value === "") {
        return showFieldError("city", "Zgjidhni qytetin.");
    }

    return showFieldError("city", "");
}

function checkAddress() {
    const address = document.querySelector("#address").value.trim();

    if (isHomeDelivery() && address.length < 5) {
        return showFieldError("address", "Shkruani rrugën dhe numrin, së paku 5 karaktere.");
    }

    return showFieldError("address", "");
}

// ---------- Eventet ----------

$(document).ready(function() {
    $("#orderDone").hide();
    showCart();
    showOrders();

    $("#clearOrders").on("click", function() {
        localStorage.removeItem("orders");
        showOrders();
        showNotice("Historiku i porosive u fshi.");
    });

    $("#cartTable").on("click", ".plus-button", function() {
        const cart = getCart();
        cart[$(this).val()].quantity++;
        saveCart(cart);
        showCart();
    });

    $("#cartTable").on("click", ".minus-button", function() {
        const cart = getCart();
        const item = cart[$(this).val()];

        if (item.quantity > 1) {
            item.quantity--;
        } else {
            cart.splice($(this).val(), 1);
        }

        saveCart(cart);
        showCart();
    });

    $("#cartTable").on("click", ".remove-button", function() {
        const cart = getCart();
        cart.splice($(this).val(), 1);
        saveCart(cart);
        showCart();
        showNotice("Produkti u largua nga shporta.");
    });

    $("#codeForm").on("submit", function(event) {
        event.preventDefault();

        const code = $("#code").val().trim().toUpperCase();

        if (code === "DRIP10") {
            discountPercent = 10;
            showFormMessage("#codeMessage", "Kodi u pranua: 10% zbritje.", "success");
        } else if (code === "") {
            discountPercent = 0;
            showFormMessage("#codeMessage", "Shkruani kodin e zbritjes.", "error");
        } else {
            discountPercent = 0;
            showFormMessage("#codeMessage", "Kodi i zbritjes nuk është i vlefshëm.", "error");
        }

        showSummary();
    });

    // Kontrollo fushën sapo përdoruesi e përfundon.
    document.querySelector("#name").addEventListener("change", checkName);
    document.querySelector("#phone").addEventListener("change", checkPhone);
    document.querySelector("#city").addEventListener("change", checkCity);
    document.querySelector("#address").addEventListener("change", checkAddress);

    // Kur ndryshon mënyra e marrjes, ndryshojnë çmimi, data dhe fushat e nevojshme.
    $("input[type='radio']").on("change", function() {
        showFieldError("city", "");
        showFieldError("address", "");
        showSummary();
    });

    document.querySelector("#orderForm").addEventListener("submit", function(event) {
        event.preventDefault();

        const results = [checkName(), checkPhone(), checkCity(), checkAddress()];

        if (results.includes(false)) {
            showFormMessage("#orderMessage", "Porosi invalide. Plotësoni fushat e shënuara me të kuqe.", "error");
            return;
        }

        const name = document.querySelector("#name").value.trim();
        const orderedItems = getCart().map(function(item) {
            return item.quantity + " x " + getProduct(item.id).name + " (" + item.size + ")";
        });

        $("#orderText").text("Faleminderit, " + name + ". Porosite: " + orderedItems.join(", ") + ". Totali është " + formatPrice(getTotal())
            + " dhe paguhet me para në dorë. " + getArrivalText());

        // Porosia ruhet para se të zbrazet shporta, sepse totali llogaritet prej saj.
        saveOrder(orderedItems);
        showOrders();

        localStorage.removeItem("cart");
        updateCartCount();

        $("#cartContent").hide();
        $("#orderDone").fadeIn(400);
    });
});
