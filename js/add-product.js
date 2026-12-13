
const productForm = document.getElementById("productForm");

productForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("productName").value.trim();
    const price = Number(document.getElementById("productPrice").value);
    const quantity = Number(document.getElementById("productQuantity").value);
    const location = document.getElementById("productLocation").value.trim();
    const origin = document.getElementById("productOrigin").value.trim();
    const harvestDate = document.getElementById("harvestDate").value;

    const deliveryDays = Number(document.getElementById("deliveryDays").value);
    const discountPercent = Number(document.getElementById("discountPercent").value);

    const description = document.getElementById("productDescription").value.trim();
    const image = document.getElementById("productImage").value.trim();

    if (
        !name ||
        !location ||
        !origin ||
        !harvestDate ||
        !description ||
        price <= 0 ||
        quantity <= 0 ||
        deliveryDays < 1 ||
        deliveryDays > 30 ||
        discountPercent < 0 ||
        discountPercent > 90
    ) {
        alert("Please enter valid product details.");
        return;
    }

    const product = {
        name: name,
        price: price,
        quantity: quantity,
        location: location,
        origin: origin,
        harvestDate: harvestDate,
        deliveryDays: deliveryDays,
        discountPercent: discountPercent,
        description: description,
        image: image,
        status: "Approved"
    };

    addProduct(product);

    alert("Product added successfully!");

    productForm.reset();

    window.location.href = "farmer-dashboard.html";

});

