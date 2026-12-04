
let cart = [];

function addToCart(name, price) {
    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();
}

function updateCart() {
    let cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    document.querySelectorAll(".nav-count").forEach(element => {
        element.textContent = cartCount;
    });

    let cartSection = document.querySelector("#cart .list-group");
    let checkoutList = document.querySelector("#checkout .list-group");

    let subtotal = cart.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);

    if (cart.length === 0) {
        cartSection.innerHTML = `
            <li class="list-group-item text-center py-5">
                <p class="mb-3">Your cart is empty.</p>
                <a href="#products" class="btn btn-navy">Browse products</a>
            </li>
        `;

        checkoutList.innerHTML = `
            <li class="list-group-item text-secondary">No items yet</li>
        `;
    } else {
        cartSection.innerHTML = cart.map((item, index) => `
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <div>
                    <strong>${item.name}</strong>
                    <p class="mb-0">$${item.price} × ${item.quantity}</p>
                </div>
                <div class="d-flex gap-2 align-items-center">
                    <button class="btn btn-sm btn-outline-dark" onclick="changeQuantity(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="btn btn-sm btn-outline-dark" onclick="changeQuantity(${index}, 1)">+</button>
                    <button class="btn btn-sm btn-danger" onclick="removeItem(${index})">Remove</button>
                </div>
            </li>
        `).join("");

        checkoutList.innerHTML = cart.map(item => `
            <li class="list-group-item d-flex justify-content-between">
                <span>${item.name} × ${item.quantity}</span>
                <span>$${item.price * item.quantity}</span>
            </li>
        `).join("");
    }

    document.querySelector("#cart .col-lg-4 .card-body").querySelectorAll(".d-flex.justify-content-between span:last-child")[0].textContent = cartCount;

    let cartSummary = document.querySelector("#cart .col-lg-4 .card-body");

    cartSummary.children[2].lastElementChild.textContent = "$" + subtotal;
    cartSummary.children[5].lastElementChild.textContent = "$" + subtotal;

    let checkoutSummary = document.querySelector("#checkout .col-lg-5 .card-body");

    checkoutSummary.children[2].lastElementChild.textContent = "$" + subtotal;

    document.querySelector("#checkout button[type='submit']").textContent = "Place order · $" + subtotal;
}

function changeQuantity(index, change) {
    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

document.addEventListener("DOMContentLoaded", function() {
    const products = document.querySelectorAll("#products .card");

    products.forEach(product => {
        const name = product.querySelector("h3").textContent;
        const price = Number(product.querySelector(".h5").textContent.replace("$", ""));

        const button = product.querySelector(".btn-amber");

        button.addEventListener("click", function(event) {
            event.preventDefault();
            addToCart(name, price);
        });
    });

    updateCart();
});

document.addEventListener("DOMContentLoaded", function() {

    const loginForm = document.querySelector("#login form");
    const signupForm = document.querySelector("#signup form");
    const checkoutForm = document.querySelector("#checkout form");

    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.querySelector("#login-email").value.trim();
        const password = document.querySelector("#login-password").value;

        if (email === "" || password === "") {
            alert("Please fill all login fields.");
        } else {
            alert("Login form validated successfully!");
        }
    });

    signupForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.querySelector("#signup-name").value.trim();
        const email = document.querySelector("#signup-email").value.trim();
        const password = document.querySelector("#signup-password").value;

        if (name === "" || email === "" || password.length < 8) {
            alert("Please enter valid signup details.");
        } else {
            alert("Signup form validated successfully!");
        }
    });

    checkoutForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        if (!checkoutForm.checkValidity()) {
            checkoutForm.reportValidity();
            return;
        }

        alert("Order placed successfully!");
        cart = [];
        updateCart();
    });

});
