import {
    showProducts,
    fetchProducts,
    searchProducts,
    renderProduct
} from "./products.js";

import { sendMessage } from "./chat.js";


showProducts(fetchProducts);

document.getElementById("search-button")
    .addEventListener("click", async () => {

        const query = document.getElementById("search-input").value;

        const products = await searchProducts(query);

        const container = document.getElementById("search-results");

        container.innerHTML = products.map(renderProduct).join("");
    });

    document.querySelectorAll("section").forEach(section => {

    const carousel = section.querySelector(".product-carousel");
    const prev = section.querySelector(".prev");
    const next = section.querySelector(".next");

    if (!carousel || !prev || !next) return;

    prev.addEventListener("click", () => {
        carousel.scrollBy({
            left: -500,
            behavior: "smooth"
        });
    });

    next.addEventListener("click", () => {
        carousel.scrollBy({
            left: 500,
            behavior: "smooth"
        });
    });

});
document.getElementById("chat-send").addEventListener("click", () => {
    const input = document.getElementById("chat-input");

    if (input.value.trim() !== "") {
        sendMessage(input.value);
        input.value = "";
    }
});