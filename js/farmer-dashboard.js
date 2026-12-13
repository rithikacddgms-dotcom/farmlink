
// Get products from localStorage
function displayProducts() {

    const products = getProducts();

    const container = document.getElementById("productContainer");

    const totalProducts = document.getElementById("totalProducts");

    // Update product count
    totalProducts.innerText = products.length;

    // Clear previous content
    container.innerHTML = "";

    // Check whether products are available
    if (products.length === 0) {

        container.innerHTML = `
            <div class="col-12">
                <div class="alert alert-info">
                    No products added yet. Start by adding your first crop!
                </div>
            </div>
        `;

        return;
    }

    // Display each product
    products.forEach(function(product) {

        const image = product.image || "images/hpimg.png";

        const card = document.createElement("div");

        card.className = "col-md-4";

        card.innerHTML = `
            <div class="dashboard-card">

                <img src="${image}" class="product-image"
                    alt="Crop image">

                <h5 class="mt-3">${product.name}</h5>

                <p>Price: ₹${product.price} / kg</p>

                <p>Quantity: ${product.quantity} kg</p>

                <p>Location: ${product.location}</p>

                <button class="btn btn-danger btn-sm delete-btn"
                    data-id="${product.id}">
                    Delete
                </button>

            </div>
        `;

        container.appendChild(card);

    });

}


// Display total orders
function displayOrders() {

    const orders = getData("farmOrders");

    document.getElementById("totalOrders").innerText =
        orders.length;

}


// Delete a product
document.getElementById("productContainer").addEventListener(
    "click",
    function(event) {

        if (event.target.classList.contains("delete-btn")) {

            const id = event.target.dataset.id;

            const products = getProducts();

            const updatedProducts = products.filter(
                product => product.id !== id
            );

            saveData("farmProducts", updatedProducts);

            displayProducts();

        }

    }
);


// Load dashboard information
displayProducts();

displayOrders();
