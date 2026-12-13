
// Get the delivery orders container
const deliveryOrders = document.getElementById("deliveryOrders");

// Get all orders
let orders = getData("farmOrders");

// Available delivery statuses
const statuses = [
    "Order Placed",
    "Confirmed",
    "Packed",
    "Out for Delivery",
    "Delivered"
];

// Display orders
function displayDeliveryOrders() {

    deliveryOrders.innerHTML = "";

    if (orders.length === 0) {

        deliveryOrders.innerHTML = `
            <div class="alert alert-info">
                No orders available currently.
            </div>
        `;

        return;
    }

    orders.forEach(function(order) {

        const card = document.createElement("div");
        card.className = "dashboard-card mb-4";

        card.innerHTML = `
            <h5 class="page-heading">Order ID: ${order.id}</h5>

            <p><strong>Customer:</strong> ${order.customerName}</p>

            <p><strong>Phone:</strong> ${order.phone}</p>

            <p><strong>Address:</strong>
                ${order.address}, ${order.city} - ${order.pincode}
            </p>

            <p><strong>Products:</strong>
                ${order.products.map(function(product) {
                    return product.name + " (" + product.quantity + " kg)";
                }).join(", ")}
            </p>

            <p><strong>Total:</strong> ₹${order.total}</p>

            <p><strong>Current Status:</strong>
                <span class="text-success fw-bold">${order.status}</span>
            </p>

            <label class="form-label">Update Delivery Status</label>

            <select class="form-select status-select"
                data-id="${order.id}">

                ${statuses.map(function(status) {
                    return `
                        <option value="${status}"
                            ${order.status === status ? "selected" : ""}>
                            ${status}
                        </option>
                    `;
                }).join("")}

            </select>

            <button class="btn btn-farm mt-3 update-btn"
                data-id="${order.id}">
                Update Status
            </button>
        `;

        deliveryOrders.appendChild(card);

    });

}

// Update order status
deliveryOrders.addEventListener("click", function(event) {

    if (event.target.classList.contains("update-btn")) {

        const orderId = event.target.dataset.id;

        const selectedStatus = document.querySelector(
            `.status-select[data-id="${orderId}"]`
        ).value;

        orders = orders.map(function(order) {

            if (order.id === orderId) {
                return {
                    ...order,
                    status: selectedStatus
                };
            }

            return order;

        });

        // Save updated orders
        saveData("farmOrders", orders);

        alert("Delivery status updated successfully!");

        displayDeliveryOrders();

    }

});

// Display orders initially
displayDeliveryOrders();
