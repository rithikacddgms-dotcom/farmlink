
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

const products = getProducts();

const product = products.find(function(item) {
    return String(item.id) === String(productId) &&
           item.status !== "Rejected";
});

const container = document.getElementById("productDetails");

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[character];
    });
}

// Display customer reviews
function displayReviews() {

    const tamil = currentLanguage === "ta";
    const allReviews = getData("farmReviews");

    const reviews = allReviews.filter(function(review) {
        return String(review.productId) === String(product.id);
    });

    const reviewContainer = document.getElementById("reviewsContainer");

    if (!reviewContainer) return;

    reviewContainer.innerHTML = "";

    const heading = document.createElement("h4");
    heading.className = "page-heading mb-3";
    heading.textContent = tamil ? "வாடிக்கையாளர் மதிப்புரைகள்" : "Customer Reviews";

    reviewContainer.appendChild(heading);

    if (reviews.length === 0) {

        const message = document.createElement("p");
        message.className = "text-muted";
        message.textContent = tamil
            ? "இதுவரை மதிப்புரைகள் இல்லை."
            : "No reviews yet for this product.";

        reviewContainer.appendChild(message);
        return;
    }

    const totalRating = reviews.reduce(function(total, review) {
        return total + Number(review.rating);
    }, 0);

    const averageRating = (totalRating / reviews.length).toFixed(1);

    const summary = document.createElement("div");
    summary.className = "alert alert-success";

    summary.textContent =
        "⭐ " + averageRating + " / 5 (" +
        reviews.length + " " +
        (tamil ? "மதிப்புரைகள்" : "reviews") + ")";

    reviewContainer.appendChild(summary);

    reviews.forEach(function(review) {

        const reviewCard = document.createElement("div");
        reviewCard.className = "border rounded p-3 mb-3";

        const rating = document.createElement("h6");
        rating.className = "text-success";

        const ratingValue = Number(review.rating);

        rating.textContent =
            "⭐".repeat(Math.max(0, Math.min(5, ratingValue))) +
            " " + ratingValue + "/5";

        const comment = document.createElement("p");
        comment.textContent = review.comment;

        const date = document.createElement("small");
        date.className = "text-muted";
        date.textContent =
            (tamil ? "தேதி: " : "Date: ") + review.date;

        reviewCard.appendChild(rating);
        reviewCard.appendChild(comment);
        reviewCard.appendChild(date);

        reviewContainer.appendChild(reviewCard);

    });
}

// Display product details
function displayProductDetails() {

    const tamil = currentLanguage === "ta";

    if (!product) {

        container.innerHTML = `
            <div class="alert alert-warning">
                ${tamil
                    ? "இந்தப் பொருள் கிடைக்கவில்லை."
                    : "This product is unavailable."}

                <a href="products.html">
                    ${tamil ? "பொருட்களுக்குத் திரும்பு" : "Back to Products"}
                </a>
            </div>`;

        return;
    }

    const image = escapeHTML(product.image || "images/hpimg.png");

    const deliveryDays = Number(product.deliveryDays) || 0;
    const discountPercent = Number(product.discountPercent) || 0;

    const deliveryInfo = deliveryDays > 0
        ? `<p><strong>${tamil ? "எதிர்பார்க்கப்படும் விநியோக நேரம்:" : "Expected Delivery Time:"}</strong> ${deliveryDays} ${tamil ? "நாட்கள்" : "days"}</p>`
        : "";

    const discountInfo = discountPercent > 0
        ? `<p class="text-success fw-bold"><strong>${tamil ? "தள்ளுபடி:" : "Discount:"}</strong> ${discountPercent}%</p>`
        : "";

    container.innerHTML = `
        <div class="row g-4">

            <div class="col-md-5">
                <img src="${image}" class="img-fluid rounded" alt="Crop image">
            </div>

            <div class="col-md-7">

                <h2 class="page-heading">${escapeHTML(product.name)}</h2>

                <h4 class="text-success">₹${Number(product.price)} / kg</h4>

                ${discountInfo}

                ${deliveryInfo}

                <p><strong>${tamil ? "கையிருப்பு அளவு:" : "Available Quantity:"}</strong>
                ${Number(product.quantity)} kg</p>

                <p><strong>${tamil ? "பண்ணை இடம்:" : "Farm Location:"}</strong>
                ${escapeHTML(product.location)}</p>

                <p><strong>${tamil ? "சாகுபடி தோற்றம்:" : "Cultivation Origin:"}</strong>
                ${escapeHTML(product.origin || (tamil ? "வழங்கப்படவில்லை" : "Not provided"))}</p>

                <p><strong>${tamil ? "அறுவடை தேதி:" : "Harvest Date:"}</strong>
                ${escapeHTML(product.harvestDate || (tamil ? "வழங்கப்படவில்லை" : "Not provided"))}</p>

                <p><strong>${tamil ? "விளக்கம்:" : "Description:"}</strong>
                ${escapeHTML(product.description || (tamil ? "வழங்கப்படவில்லை" : "Not provided"))}</p>

                <p class="text-success fw-bold">
                    ${tamil ? "நேரடியாக விவசாயியிடமிருந்து" : "Directly from the farmer"}
                </p>

                <div class="mb-3">

                    <label class="form-label">
                        ${tamil ? "அளவைத் தேர்ந்தெடுக்கவும் (kg)" : "Select Quantity (kg)"}
                    </label>

                    <input type="number"
                           id="selectedQuantity"
                           class="form-control"
                           min="1"
                           max="${Number(product.quantity)}"
                           value="1">

                </div>

                <button class="btn btn-farm" id="addToCartBtn">
                    ${tamil ? "கூடையில் சேர்" : "Add to Cart"}
                </button>

                <a href="products.html" class="btn btn-secondary">
                    ${tamil ? "திரும்பிச் செல்" : "Back to Products"}
                </a>

                <a href="report.html?product=${encodeURIComponent(product.name)}"
                   class="btn btn-outline-danger mt-2">
                    ${tamil ? "பொருளைப் புகாரளி" : "Report Product"}
                </a>

            </div>
        </div>

        <hr class="my-5">

        <div id="reviewsContainer"></div>
    `;

    displayReviews();

    // Add to cart
    document.getElementById("addToCartBtn").addEventListener("click", function() {

        const quantity = Number(
            document.getElementById("selectedQuantity").value
        );

        if (!Number.isInteger(quantity) || quantity < 1) {
            alert(tamil ? "சரியான அளவை உள்ளிடவும்." : "Please enter a valid quantity.");
            return;
        }

        if (quantity > product.quantity) {
            alert(tamil
                ? "கையிருப்பில் " + product.quantity + " kg மட்டுமே உள்ளது."
                : "Only " + product.quantity + " kg is available.");
            return;
        }

        const cart = getData("farmCart");

        const existingItem = cart.find(function(item) {
            return item.id === product.id;
        });

        if (existingItem) {

            if (existingItem.quantity + quantity > product.quantity) {
                alert(tamil
                    ? "கையிருப்பு அளவை விட அதிகமாக சேர்க்க முடியாது."
                    : "You cannot add more than the available stock.");
                return;
            }

            existingItem.quantity += quantity;

        } else {

            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: quantity
            });

        }

        saveData("farmCart", cart);

        alert(tamil
            ? "பொருள் கூடையில் சேர்க்கப்பட்டது!"
            : "Product added to cart successfully!");

        window.location.href = "cart.html";

    });

}

// Display product on page load
displayProductDetails();

// Refresh language when changed in another tab
window.addEventListener("storage", function(event) {

    if (event.key === "farmLanguage") {
        currentLanguage = localStorage.getItem("farmLanguage") || "en";
        displayProductDetails();
    }

});

// Refresh reviews when another tab submits one
window.addEventListener("storage", function(event) {

    if (event.key === "farmReviews" && product) {
        displayReviews();
    }

});

// Refresh when language changes in the same tab
window.addEventListener("farmLanguageChanged", function() {
    displayProductDetails();
});
