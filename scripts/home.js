// Ballina: kategoritë, produktet e zgjedhura dhe zbritjet.

$(document).ready(function() {
    // Një kartelë për secilën kategori, me foton e produktit të parë.
    categories.forEach(function(category) {
        const categoryProducts = products.filter(function(product) {
            return product.category === category;
        });

        $("#categoryList").append(`
            <a class="category-card" href="produktet.html" id="${category}">
                <img src="${categoryProducts[0].image}" alt="">
                <span>${category}</span>
            </a>
        `);
    });

    // E ruajmë kategorinë, që faqja Produktet ta hapë të filtruar.
    $("#categoryList").on("click", ".category-card", function() {
        localStorage.setItem("selectedCategory", $(this).attr("id"));
    });

    // Produktet e zgjedhura
    const featuredProducts = products.filter(function(product) {
        return product.featured;
    });
    showProducts("#featuredList", featuredProducts);

    // Zbritjet
    const saleProducts = products.filter(function(product) {
        return product.oldPrice !== null;
    });
    $("#saleCount").text(saleProducts.length + " produkte");

    for (const product of saleProducts) {
        $("#saleTable").append(`
            <tr>
                <td>${product.name}</td>
                <td><del>${formatPrice(product.oldPrice)}</del></td>
                <td>${formatPrice(product.price)}</td>
            </tr>
        `);
    }

    $("#saleDetails").hide();

    let saleIsOpen = false;

    $("#saleButton").on("click", function() {
        saleIsOpen = !saleIsOpen;
        $("#saleDetails").slideToggle(300);

        if (saleIsOpen) {
            $("#saleButton").text("Fshih çmimet e ulura");
        } else {
            $("#saleButton").text("Shfaq çmimet e ulura");
        }
    });
});
