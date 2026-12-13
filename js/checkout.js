
const cart = getData("farmCart");

const summary = document.getElementById("checkoutSummary");
const totalElement = document.getElementById("checkoutTotal");
const checkoutForm = document.getElementById("checkoutForm");

const paymentMethod = document.getElementById("paymentMethod");

let total = 0;

// Display order summary
function displayCheckoutSummary() {

    summary.innerHTML = "";

    const tamil = currentLanguage === "ta";

    if (cart.length === 0) {

        summary.innerHTML = `
            <div class="alert alert-warning">
                ${tamil
                    ? "உங்கள் கூடை காலியாக உள்ளது!"
                    : "Your cart is empty!"}

                <a href="products.html">
                    ${tamil ? "பொருட்களைப் பாருங்கள்" : "Explore Products"}
                </a>
            </div>`;

        checkoutForm.querySelector("button[type='submit']").disabled = true;

        return;
    }

    checkoutForm.querySelector("button[type='submit']").disabled = false;

    cart.forEach(function(item) {

        const subtotal = item.price * item.quantity;

        const productInfo = document.createElement("p");

        productInfo.textContent =
            item.name + " - " +
            item.quantity + " kg = ₹" + subtotal;

        summary.appendChild(productInfo);

    });

}

// Update payment option translations
function translatePaymentOptions() {

    const tamil = currentLanguage === "ta";

    paymentMethod.options[0].text =
        tamil ? "பொருள் கிடைத்ததும் பணம் செலுத்துதல்" : "Cash on Delivery";

    paymentMethod.options[1].text =
        tamil ? "UPI (செயல்விளக்கம்)" : "UPI (Demo)";

}

// Update the total
function calculateTotal() {

    total = 0;

    cart.forEach(function(item) {
        total += item.price * item.quantity;
    });

    totalElement.innerText = total;

}

// Refresh checkout when language changes
function refreshCheckout() {

    displayCheckoutSummary();

    translatePaymentOptions();

    calculateTotal();

}

// Initial display
refreshCheckout();

// Listen for language changes
window.addEventListener("farmLanguageChanged", refreshCheckout);

// Place order
checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value;
    const address = document.getElementById("deliveryAddress").value.trim();
    const city = document.getElementById("customerCity").value.trim();
    const pincode = document.getElementById("customerPincode").value;
    const payment = paymentMethod.value;

    const order = {

        customerName: name,
        phone: phone,
        address: address,
        city: city,
        pincode: pincode,
        paymentMethod: payment,
        products: cart,
        total: total,
        status: "Order Placed",
        orderDate: new Date().toLocaleString()

    };

    addOrder(order);

    saveData("farmCart", []);

    alert(
        currentLanguage === "ta"
            ? "உங்கள் ஆர்டர் வெற்றிகரமாக பதிவு செய்யப்பட்டது!"
            : "Your order has been placed successfully!"
    );

    window.location.href = "my-orders.html";

});
