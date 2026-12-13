
// Get saved data from localStorage
function getData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

// Save data into localStorage
function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// Generate a unique ID
function generateId() {
    return Date.now().toString();
}

// Save a new product
function addProduct(product) {
    const products = getData("farmProducts");

    product.id = generateId();

    products.push(product);

    saveData("farmProducts", products);
}

// Get all products
function getProducts() {
    return getData("farmProducts");
}

// Save an order
function addOrder(order) {
    const orders = getData("farmOrders");

    order.id = generateId();

    orders.push(order);

    saveData("farmOrders", orders);
}
