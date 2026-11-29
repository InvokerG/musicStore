import { addToCart, renderCart } from "./cart.js";

export async function fetchProducts() {
    const response = await fetch(
        "http://127.0.0.1:8000/items/"
    );

    return response.json();
}

export function getCategory(product) {
    return product.condition.toLowerCase();
}

export function renderProduct(product) {
    return `
        <article>
            <h2>${product.brand} ${product.name}</h2>

            <img src="${new URL(product.image, "http://127.0.0.1:8000").href}"
                 width="200">

            <p>Price: $${product.price}</p>
            <p>Quantity: ${product.quantity}</p>
        </article>
    `;
}

export async function showProducts(provider) {
    const products = await provider();

    document.getElementById("new-products").innerHTML = "";
    document.getElementById("used-products").innerHTML = "";
    document.getElementById("deals-products").innerHTML = "";

    products.forEach(p => {
        const id = `${getCategory(p)}-products`;
        const container = document.getElementById(id);

        if (container) {
            const wrapper = document.createElement("div");

            wrapper.innerHTML = renderProduct(p);

            const button = document.createElement("button");

            button.textContent = "Add to Cart";

            button.addEventListener("click", () => {
                addToCart(p);
            });

            wrapper.appendChild(button);
            container.appendChild(wrapper);
        }
    });
}

export async function searchProducts(query) {
    const response = await fetch(
        `http://127.0.0.1:8000/search/?search=${encodeURIComponent(query)}`
    );

    return await response.json();
}

