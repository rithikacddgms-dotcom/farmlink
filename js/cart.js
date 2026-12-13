
const cartContainer = document.getElementById("cartContainer");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

let cart = getData("farmCart");

function displayCart() {

    cartContainer.innerHTML = "";

    let total = 0;

    const tamil = currentLanguage === "ta";

    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <div class="alert alert-info">
                ${tamil
                    ? "உங்கள் கூடை காலியாக உள்ளது. பொருட்களைப் பாருங்கள்!"
                    : "Your cart is empty. Explore our products!"}
            </div>`;

        cartTotal.innerText = "0";
        checkoutBtn.disabled = true;

        return;
    }

    checkoutBtn.disabled = false;

    cart.forEach(function(item, index) {

        const subtotal = item.price * item.quantity;

        total += subtotal;

        const card = document.createElement("div");
        card.className = "dashboard-card mb-3";

        card.innerHTML = `
            <div class="row align-items-center">

                <div class="col-md-8">

                    <h5>${item.name}</h5>

                    <p>${tamil ? "விலை" : "Price"}: ₹${item.price} / kg</p>

                    <p>${tamil ? "அளவு" : "Quantity"}: ${item.quantity} kg</p>

                    <p>${tamil ? "துணைத் தொகை" : "Subtotal"}: ₹${subtotal}</p>

                </div>

                <div class="col-md-4">

                    <button class="btn btn-danger btn-sm remove-btn"
                            data-index="${index}">

                        ${tamil ? "நீக்கு" : "Remove"}

                    </button>

                </div>

            </div>`;

        cartContainer.appendChild(card);

    });

    cartTotal.innerText = total;

}

// Remove products from cart
cartContainer.addEventListener("click", function(event) {

    if (event.target.classList.contains("remove-btn")) {

        const index = Number(event.target.dataset.index);

        cart.splice(index, 1);

        saveData("farmCart", cart);

        displayCart();

    }

});

// Proceed to checkout
checkoutBtn.addEventListener("click", function() {

    window.location.href = "checkout.html";

});

// Display cart when page loads
displayCart();

// Refresh cart when language changes
window.addEventListener("farmLanguageChanged", displayCart);
