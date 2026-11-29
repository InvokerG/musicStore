let cart = JSON.parse(localStorage.getItem("cart")) || [];

let animationTimer;

function animateCart(action) {
    const button = document.getElementById("cart-button");

    clearTimeout(animationTimer);

    button.classList.remove("added", "removed");

    void button.offsetWidth;

    button.classList.add(action);

    animationTimer = setTimeout(() => {
        button.classList.remove(action);
    }, 400);
}

export function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: Number(product.price),
            quantity: 1
        });
    }

    saveCart();
    renderCart();
    animateCart("added");

}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

export function renderCart() {
    const container = document.getElementById("cart-items");

    container.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;

        total += subtotal;
        count += item.quantity;

        const row = document.createElement("div");
        row.className = "cart-item";

        const name = document.createElement("span");
        name.textContent =
            `${item.name} x ${item.quantity} - $${subtotal.toFixed(2)}`;

        const minus = document.createElement("button");
        minus.textContent = "-";

        minus.addEventListener("click", () => {
            decreaseQuantity(item.id);
        });

        const plus = document.createElement("button");
        plus.textContent = "+";

        plus.addEventListener("click", () => {
            increaseQuantity(item.id);
        });

        const remove = document.createElement("button");
        remove.textContent = "Remove";

        remove.addEventListener("click", () => {
            removeFromCart(item.id);
        });

        row.append(name, minus, plus, remove);

        container.appendChild(row);
    });

    document.getElementById("cart-total").textContent =
        total.toFixed(2);

    document.getElementById("cart-count").textContent =
        count;
}



function increaseQuantity(id) {
    const item = cart.find(item => item.id === id);

    if (item) {
        item.quantity += 1;
    }

    saveCart();
    renderCart();
    animateCart("added");

}



function decreaseQuantity(id) {
    const item = cart.find(item => item.id === id);

    if (item) {
        item.quantity -= 1;

        if (item.quantity === 0) {
            cart = cart.filter(item => item.id !== id);
        }

        saveCart();
        renderCart();
        animateCart("removed");
    }
}



function removeFromCart(id) {
    if (!cart.some(item => item.id === id)) return;

    cart = cart.filter(item => item.id !== id);

    saveCart();
    renderCart();
    animateCart("removed");
}






