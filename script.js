import {
    showProducts,
    fetchProducts,
    searchProducts,
    renderProduct
} from "./products.js";

import { renderCart } from "./cart.js";
import { sendMessage } from "./chat.js";

// Initialize products and shopping cart
showProducts(fetchProducts);
renderCart();

// Shopping cart button
const cartButton = document.getElementById("cart-button");
const cartBody = document.getElementById("cart-body");

cartButton.addEventListener("click", () => {

    cartBody.hidden = !cartBody.hidden;

    cartButton.textContent = cartBody.hidden ? "+" : "−";
});

// Search functionality
document.getElementById("search-button")
    .addEventListener("click", async () => {

        const query = document.getElementById("search-input").value;

        const products = await searchProducts(query);

        const container = document.getElementById("search-results");

        container.innerHTML = products.map(renderProduct).join("");
    });

// Product carousel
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

// Customer support chat
document.getElementById("chat-send")
    .addEventListener("click", () => {

        const input = document.getElementById("chat-input");

        if (input.value.trim() !== "") {
            sendMessage(input.value);
            input.value = "";
        }
    });