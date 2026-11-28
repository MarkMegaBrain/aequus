const products = document.querySelectorAll(".product");

const modal = document.getElementById("product-modal");

const desserts = {
    CLASSICA: {
        description: "Чистота линий. Абсолютное равновесие.",
        flavor: "Ваниль, миндаль, белый шоколад.",
        price: 160
    },

    CONTRAST: {
        description: "Столкновение противоположностей.",
        flavor: "Тёмный шоколад, карамель, кофе.",
        price: 190
    },

    AFFECTUS: {
        description: "Эмоции, заключённые в форму.",
        flavor: "Малина, роза, фисташка.",
        price: 180
    },

    ELIX: {
        description: "За пределами привычного.",
        flavor: "Лимон, бергамот, ваниль.",
        price: 210
    }
};

products.forEach(function(product) {

    product.addEventListener("click", function() {

        const name = product.querySelector("h3").textContent;
        const image = product.querySelector("img").src;
        const dessert = desserts[name];

        document.getElementById("modal-name").textContent = name;

        document.getElementById("modal-image").src = image;
        document.getElementById("modal-image").alt = name;

        document.getElementById("modal-description").textContent =
            dessert.description;

        document.getElementById("modal-flavor").textContent =
            dessert.flavor;

        document.getElementById("modal-price").textContent =
            dessert.price + " BYN";

        modal.showModal();

    });

});

document.querySelector(".modal-close")
    .addEventListener("click", function() {

        modal.close();

    });

    const cart = JSON.parse(
    localStorage.getItem("aequus-cart") || "[]"
);

document.getElementById("add-to-cart")
    .addEventListener("click", function() {

        const name = document
            .getElementById("modal-name").textContent;

        cart.push({
            name: name,
            price: desserts[name].price
        });

        document.getElementById("cart-count").textContent =
            cart.length;
saveCart();
        modal.close();

    });

   const cartModal = document.getElementById("cart-modal");

function renderCart() {

    document.getElementById("checkout-button").disabled =
    cart.length === 0;

      saveCart();

    const container = document.getElementById("cart-items");

    container.innerHTML = "";

    let total = 0;

    Object.keys(desserts).forEach(function(name) {

        const quantity = cart.filter(
            item => item.name === name
        ).length;

        if (quantity === 0) return;

        const price = desserts[name].price;

        total += price * quantity;

        container.innerHTML += `
            <div class="cart-item">

                <strong>${name}</strong>

                <div class="cart-controls">
                    <button onclick="removeItem('${name}')">−</button>
                    <span>${quantity}</span>
                    <button onclick="addItem('${name}')">+</button>
                </div>

                <span>${price * quantity} BYN</span>

            </div>
        `;
    });

    if (cart.length === 0) {
        container.textContent = "Ваша корзина пуста.";
    }

    document.getElementById("cart-total").textContent =
        total + " BYN";

    document.getElementById("cart-count").textContent =
        cart.length;
}

function addItem(name) {

    cart.push({
        name: name,
        price: desserts[name].price
    });

    renderCart();
}

function removeItem(name) {

    const index = cart.findIndex(
        item => item.name === name
    );

    if (index !== -1) {
        cart.splice(index, 1);
    }

    renderCart();
}

document.querySelector('a[href="#cart"]')
    .addEventListener("click", function(event) {

        event.preventDefault();

        renderCart();

        cartModal.showModal();
    });

document.getElementById("cart-close")
    .addEventListener("click", function() {

        cartModal.close();
    });

document.getElementById("clear-cart")
    .addEventListener("click", function() {

        cart.length = 0;

        renderCart();
    });

    function saveCart() {
    localStorage.setItem(
        "aequus-cart",
        JSON.stringify(cart)
    );
}

renderCart();

const checkoutModal = document.getElementById("checkout-modal");
const checkoutForm = document.getElementById("checkout-form");
const checkoutButton = document.getElementById("checkout-button");

checkoutButton.addEventListener("click", function() {

    if (cart.length === 0) return;

    let total = 0;
    let summary = "";

    Object.keys(desserts).forEach(function(name) {

        const quantity = cart.filter(
            item => item.name === name
        ).length;

        if (quantity === 0) return;

        const price = desserts[name].price * quantity;

        total += price;

        summary += `
            <div class="cart-item">
                <strong>${name} × ${quantity}</strong>
                <span>${price} BYN</span>
            </div>
        `;
    });

    document.getElementById("checkout-items").innerHTML =
        summary;

    document.getElementById("checkout-total").textContent =
        total + " BYN";

    checkoutForm.hidden = false;

    document.getElementById("order-success").hidden = true;

    cartModal.close();

    checkoutModal.showModal();
});

document.getElementById("checkout-close")
    .addEventListener("click", function() {

        checkoutModal.close();
    });

document.getElementById("delivery-method")
    .addEventListener("change", function() {

        const delivery = this.value === "delivery";

        document.getElementById("delivery-address").hidden =
            !delivery;

        document.getElementById("address-input").required =
            delivery;
    });

document.getElementById("happiness")
    .addEventListener("change", function() {

        document.getElementById("happiness-message").hidden =
            !this.checked;
    });

checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) return;

    cart.length = 0;

    renderCart();

    checkoutForm.reset();

    document.getElementById("happiness-message").hidden = true;

    document.getElementById("delivery-address").hidden = true;

    document.getElementById("address-input").required = false;

    checkoutForm.hidden = true;

    document.getElementById("order-success").hidden = false;
});


  const revealElements = document.querySelectorAll(
    ".product, #philosophy h2, #philosophy p, #atelier h2, #atelier p"
);

const observer = new IntersectionObserver(
    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },
    { threshold: 0.1 }
);

revealElements.forEach(function(element, index) {

    element.classList.add("reveal-ready");

    element.style.transitionDelay =
        (index % 4) * 0.15 + "s";

    observer.observe(element);

});