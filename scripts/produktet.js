// Faqja Produktet: kërkimi, filtrat dhe tabela e madhësive.

function matchesPrice(product, range) {
    if (range === "low") {
        return product.price <= 30;
    } else if (range === "middle") {
        return product.price > 30 && product.price <= 60;
    } else if (range === "high") {
        return product.price > 60;
    } else {
        return true;
    }
}

function filterProducts() {
    const search = document.querySelector("#search").value.trim().toLowerCase();
    const category = document.querySelector("#category").value;
    const color = document.querySelector("#color").value;
    const price = document.querySelector("#price").value;
    const onlySale = document.querySelector("#onlySale").checked;

    const results = products.filter(function(product) {
        const matchesSearch = product.name.toLowerCase().includes(search)
            || product.category.toLowerCase().includes(search);
        const matchesCategory = category === "" || product.category === category;
        const matchesColor = color === "" || product.color === color;
        const matchesSale = !onlySale || product.oldPrice !== null;

        return matchesSearch && matchesCategory && matchesColor && matchesSale && matchesPrice(product, price);
    });

    showProducts("#productList", results);

    if (results.length === 0) {
   $("#resultCount").text("Nuk gjetëm asnjë produkt. Provo filtra të tjerë.");
    } else if (results.length === 1) {
        $("#resultCount").text("1 produkt");
    } else {
        $("#resultCount").text(results.length + " produkte");
    }
}

$(document).ready(function() {
    categories.forEach(function(category) {
        $("#category").append(`<option value="${category}">${category}</option>`);
    });

    colors.forEach(function(color) {
        $("#color").append(`<option value="${color}">${color}</option>`);
    });

    // Kategoria e klikuar në ballinë përdoret vetëm një herë.
    const selectedCategory = localStorage.getItem("selectedCategory");

    if (selectedCategory !== null) {
        $("#category").val(selectedCategory);
        localStorage.removeItem("selectedCategory");
    }

    filterProducts();

    document.querySelector("#search").addEventListener("input", filterProducts);
    document.querySelector("#category").addEventListener("change", filterProducts);
    document.querySelector("#color").addEventListener("change", filterProducts);
    document.querySelector("#price").addEventListener("change", filterProducts);
    document.querySelector("#onlySale").addEventListener("change", filterProducts);

    // Enter në fushën e kërkimit nuk duhet ta rifreskojë faqen.
    document.querySelector("#filterForm").addEventListener("submit", function(event) {
        event.preventDefault();
    });

    document.querySelector("#clearFilters").addEventListener("click", function() {
        document.querySelector("#filterForm").reset();
        filterProducts();
    });

    // Shënimi i madhësisë në tabelë
    $("#sizeTable tbody tr").on("click", function() {
        $("#sizeTable tbody tr").removeClass("selected");
        $(this).addClass("selected");
    });
});
