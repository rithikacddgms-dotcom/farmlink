
// Get the orders container
const ordersContainer = document.getElementById("ordersContainer");

// Get all saved orders
const orders = getData("farmOrders");

// Display orders
function displayOrders() {

    ordersContainer.innerHTML = "";

    // Check whether orders exist
    if (orders.length === 0) {

        ordersContainer.innerHTML = `
            <div class="alert alert-info">
                You haven't placed any orders yet!
            </div>
        `;

        return;
    }

    // Display each order
    orders.forEach(function(order) {

        const card = document.createElement("div");

        card.className = "dashboard-card mb-4";

        // Display ordered products
        let productDetails = "";

        order.products.forEach(function(product) {

            productDetails += `
                <p>
                    ${product.name} -
                    ${product.quantity} kg
                    (₹${product.price * product.quantity})
                </p>
            `;

        });

        card.innerHTML = `
            <h5 class="page-heading">
                Order ID: ${order.id}
            </h5>

            <p><strong>Order Date:</strong> ${order.orderDate}</p>

            <hr>

            <h6>Products Ordered:</h6>

            ${productDetails}

            <hr>

            <p>
                <strong>Total Amount:</strong>
                ₹${order.total}
            </p>

            <p>
                <strong>Payment Method:</strong>
                ${order.paymentMethod}
            </p>

            <p>
                <strong>Order Status:</strong>
                <span class="text-success fw-bold">
                    ${order.status}
                </span>
            </p>

            <a href="track-order.html?id=${encodeURIComponent(order.id)}"
                class="btn btn-farm btn-sm">
                Track Order
            </a>
        `;

        ordersContainer.appendChild(card);

    });

}

// Display saved orders
displayOrders();
