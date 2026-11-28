import {
    showProducts,
    fetchProducts,
    searchProducts,
    renderProduct
} from "./products.js";

showProducts(fetchProducts);

document.getElementById("search-button")
    .addEventListener("click", async () => {

        const query = document.getElementById("search-input").value;

        const products = await searchProducts(query);

        const container = document.getElementById("search-results");

        container.innerHTML = products.map(renderProduct).join("");
    });