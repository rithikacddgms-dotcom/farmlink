
const productsContainer = document.getElementById("productsContainer");

const searchInput = document.getElementById("searchInput");
const locationFilter = document.getElementById("locationFilter");
const maxPrice = document.getElementById("maxPrice");
const sortFilter = document.getElementById("sortFilter");

const deliveryFilter = document.getElementById("deliveryFilter");
const ratingFilter = document.getElementById("ratingFilter");
const discountFilter = document.getElementById("discountFilter");

function getAverageRating(productId) {

    const reviews = getData("farmReviews");

    const productReviews = reviews.filter(function(review) {
        return String(review.productId) === String(productId);
    });

    if (productReviews.length === 0) {
        return 0;
    }

    const totalRating = productReviews.reduce(function(total, review) {
        return total + Number(review.rating);
    }, 0);

    return totalRating / productReviews.length;
}

function displayProducts() {

    const allProducts = getProducts();

    let filteredProducts = allProducts.filter(function(product) {
        return product.status !== "Rejected";
    });

    // Search by crop name
    const searchValue = searchInput.value.toLowerCase().trim();

    filteredProducts = filteredProducts.filter(function(product) {
        return (product.name || "").toLowerCase().includes(searchValue);
    });

    // Filter by location
    const locationValue = locationFilter.value.toLowerCase().trim();

    filteredProducts = filteredProducts.filter(function(product) {
        return (product.location || "").toLowerCase().includes(locationValue);
    });

    // Filter by maximum price
    const priceValue = Number(maxPrice.value);

    if (maxPrice.value !== "") {
        filteredProducts = filteredProducts.filter(function(product) {
            return Number(product.price) <= priceValue;
        });
    }

    // Filter by delivery time
    const deliveryValue = Number(deliveryFilter.value);

    if (deliveryFilter.value !== "all") {
        filteredProducts = filteredProducts.filter(function(product) {
            return Number(product.deliveryDays) > 0 &&
                   Number(product.deliveryDays) <= deliveryValue;
        });
    }

    // Filter by customer rating
    const ratingValue = Number(ratingFilter.value);

    if (ratingValue > 0) {
        filteredProducts = filteredProducts.filter(function(product) {
            return getAverageRating(product.id) >= ratingValue;
        });
    }

    // Filter by discount
    const discountValue = Number(discountFilter.value);

    if (discountValue > 0) {
        filteredProducts = filteredProducts.filter(function(product) {
            return Number(product.discountPercent) >= discountValue;
        });
    }

    // Sort products by price
    if (sortFilter.value === "low") {

        filteredProducts.sort(function(a, b) {
            return Number(a.price) - Number(b.price);
        });

    } else if (sortFilter.value === "high") {

        filteredProducts.sort(function(a, b) {
            return Number(b.price) - Number(a.price);
        });

    }

    productsContainer.innerHTML = "";

    // Show message if no products are available
    if (filteredProducts.length === 0) {

        const message = document.createElement("div");
        message.className = "col-12";

        const alertBox = document.createElement("div");
        alertBox.className = "alert alert-info";

        alertBox.textContent =
            currentLanguage === "ta"
                ? "பொருத்தமான அங்கீகரிக்கப்பட்ட பொருட்கள் இல்லை!"
                : "No matching products found!";

        message.appendChild(alertBox);
        productsContainer.appendChild(message);

        return;
    }

    // Display product cards
    filteredProducts.forEach(function(product) {

        const card = document.createElement("div");
        card.className = "col-md-4";

        const image = product.image || "images/hpimg.png";

        const detailsText =
            currentLanguage === "ta" ? "விவரங்களைப் பார்க்க" : "View Details";

        const availableText =
            currentLanguage === "ta" ? "கையிருப்பு" : "Available";

        const locationText =
            currentLanguage === "ta" ? "இடம்" : "Location";

        const deliveryText =
            currentLanguage === "ta" ? "விநியோக நாட்கள்" : "Delivery Days";

        const ratingText =
            currentLanguage === "ta" ? "மதிப்பீடு" : "Rating";

        const discountText =
            currentLanguage === "ta" ? "தள்ளுபடி" : "Discount";

        const averageRating = getAverageRating(product.id);

        const deliveryInfo = product.deliveryDays
            ? `<p>${deliveryText}: ${Number(product.deliveryDays)} days</p>`
            : "";

        const ratingInfo = averageRating > 0
            ? `<p>${ratingText}: ${averageRating.toFixed(1)} / 5</p>`
            : `<p>${ratingText}: No reviews yet</p>`;

        const discountInfo = Number(product.discountPercent) > 0
            ? `<p>${discountText}: ${Number(product.discountPercent)}%</p>`
            : "";

        card.innerHTML = `
            <div class="dashboard-card">

                <img src="${image}" class="product-image" alt="Crop image">

                <h5 class="mt-3"></h5>

                <p>₹${Number(product.price)} / kg</p>

                <p>${availableText}: ${Number(product.quantity)} kg</p>

                <p>${locationText}: </p>

                ${deliveryInfo}

                ${ratingInfo}

                ${discountInfo}

                <button class="btn btn-farm view-details-btn">
                    ${detailsText}
                </button>

            </div>`;

        // Add product information safely
        card.querySelector("h5").textContent = product.name || "";
        card.querySelector(".dashboard-card p:nth-of-type(3)").textContent =
            `${locationText}: ${product.location || ""}`;

        card.querySelector(".view-details-btn").addEventListener("click", function() {

            window.location.href =
                "product-details.html?id=" + encodeURIComponent(product.id);

        });

        productsContainer.appendChild(card);

    });

}

// Run filters whenever an input changes
searchInput.addEventListener("input", displayProducts);
locationFilter.addEventListener("input", displayProducts);
maxPrice.addEventListener("input", displayProducts);
sortFilter.addEventListener("change", displayProducts);

deliveryFilter.addEventListener("change", displayProducts);
ratingFilter.addEventListener("change", displayProducts);
discountFilter.addEventListener("change", displayProducts);

// Refresh products when the language changes
window.addEventListener("farmLanguageChanged", displayProducts);

displayProducts();
