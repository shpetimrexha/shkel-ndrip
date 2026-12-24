// Kodi i përbashkët për të gjitha faqet: shporta, kartelat, menyja dhe njoftimet.

const freeDeliveryLimit = 50;
const deliveryCost = 2.5;

// ---------- Ndihmëse ----------

function formatPrice(price) {
    return price.toFixed(2) + " €";
}

// Shfaq një njoftim të shkurtër në fund të ekranit dhe e fsheh pas 2.5 sekondash.
let noticeTimer = null;

function showNotice(text) {
    clearTimeout(noticeTimer);
    $("#notice").text(text);
    $("#notice").fadeIn(200);

    noticeTimer = setTimeout(function() {
        $("#notice").fadeOut(300);
    }, 2500);
}

// Shfaq mesazhin e një forme. type është "success" ose "error".
function showFormMessage(selector, text, type) {
    $(selector).removeClass("success");
    $(selector).removeClass("error");
    $(selector).addClass(type);
    $(selector).text(text);
}

// Shfaq ose pastron gabimin e një fushe. Kthen true kur fusha është në rregull.
function showFieldError(fieldId, text) {
    const field = document.querySelector("#" + fieldId);
    const error = document.querySelector("#" + fieldId + "Error");

    error.textContent = text;

    if (text === "") {
        field.classList.remove("invalid");
        return true;
    } else {
        field.classList.add("invalid");
        return false;
    }
}

// ---------- Shporta në Local Storage ----------

function getCart() {
    const savedCart = localStorage.getItem("cart");

    if (savedCart === null) {
        return [];
    }

    return JSON.parse(savedCart);
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const count = getCart().reduce(function(sum, item) {
        return sum + item.quantity;
    }, 0);

    $("#cartCount").text(count);
}

function addToCart(productId, size) {
    const cart = getCart();
    const product = products.find(function(item) {
        return item.id === productId;
    });
    const existingItem = cart.find(function(item) {
        return item.id === productId && item.size === size;
    });

    if (existingItem) {
        existingItem.quantity = existingItem.quantity + 1;
    } else {
        cart.push({ id: productId, size: size, quantity: 1 });
    }

    saveCart(cart);
    showNotice(product.name + " (" + size + ") u shtua në shportë.");
}

// ---------- Kartelat e produkteve ----------

function createProductCard(product) {
    let options = "";

    for (const size of product.sizes) {
        options += `<option value="${size}">${size}</option>`;
    }

    let price = `<ins>${formatPrice(product.price)}</ins>`;
    let badge = "";

    if (product.oldPrice !== null) {
        price = `<del>${formatPrice(product.oldPrice)}</del> ` + price;
        badge = `<span class="badge">Zbritje</span>`;
    }

    return `
        <article class="product-card">
            ${badge}
            <img src="${product.image}" alt="${product.alt}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <p class="price">${price}</p>
                <div class="product-actions">
                    <label for="size${product.id}">Madhësia:</label>
                    <select id="size${product.id}">${options}</select>
                    <button type="button" class="button add-button" value="${product.id}">Shto në shportë</button>
                </div>
            </div>
        </article>
    `;
}

function showProducts(container, list) {
    $(container).empty();

    list.forEach(function(product) {
        $(container).append(createProductCard(product));
    });
}

// ---------- Eventet e përbashkëta ----------

$(document).ready(function() {
    updateCartCount();

    const today = new Date();
    $("#currentYear").text(today.getFullYear());

    // Menyja në telefon
    $("#menuButton").on("click", function() {
        $("#mainNav").toggleClass("open");

        if ($("#menuButton").attr("aria-expanded") === "false") {
            $("#menuButton").attr("aria-expanded", "true");
            $("#menuButton").text("Mbyll");
        } else {
            $("#menuButton").attr("aria-expanded", "false");
            $("#menuButton").text("Menyja");
        }
    });

    // Event delegation: kartelat krijohen më vonë, prandaj klikimi kapet te main.
    $("main").on("click", ".add-button", function() {
        const productId = $(this).val();
        const size = $("#size" + productId).val();

        addToCart(productId, size);
    });

    // Abonimi: email-in e kontrollon HTML me required dhe type="email".
    $("#newsletterForm").on("submit", function(event) {
        event.preventDefault();
        showFormMessage("#newsletterMessage", "Faleminderit! U abonove me sukses.", "success");
        $("#newsletterEmail").val("");
    });
});
