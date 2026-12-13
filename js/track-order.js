
// Get order ID from URL
const params = new URLSearchParams(window.location.search);
const orderId = params.get("id");

// Get all orders
const orders = getData("farmOrders");

// Find selected order
const order = orders.find(function(item) {
    return item.id === orderId;
});

// Get tracking container
const container = document.getElementById("trackingContainer");

// Display tracking information
if (order) {

    const statuses = [
        "Order Placed",
        "Confirmed",
        "Packed",
        "Out for Delivery",
        "Delivered"
    ];

    const currentIndex = statuses.indexOf(order.status);

    let trackingHTML = `
        <div class="dashboard-card">

            <h5>Order ID: ${order.id}</h5>

            <p><strong>Customer:</strong> ${order.customerName}</p>

            <p><strong>Delivery Address:</strong>
                ${order.address}, ${order.city} - ${order.pincode}
            </p>

            <hr>

            <h5 class="page-heading mb-4">Delivery Progress</h5>
    `;

    statuses.forEach(function(status, index) {

        const completed = index <= currentIndex;

        trackingHTML += `
            <div class="d-flex align-items-center mb-3">

                <span class="me-3 fs-4">
                    ${completed ? "✅" : "⚪"}
                </span>

                <span class="${completed ? "text-success fw-bold" : "text-muted"}">
                    ${status}
                </span>

            </div>
        `;

    });

    trackingHTML += `
            <hr>

            <p>
                <strong>Current Status:</strong>
                ${order.status}
            </p>

            <p>
                <strong>Total Amount:</strong>
                ₹${order.total}
            </p>

            <a href="my-orders.html" class="btn btn-farm">
                Back to My Orders
            </a>

        </div>
    `;

    container.innerHTML = trackingHTML;

} else {

    container.innerHTML = `
        <div class="alert alert-danger">
            Order not found!
            <a href="my-orders.html">Go back to My Orders</a>
        </div>
    `;

}

