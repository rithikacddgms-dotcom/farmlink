
let currentLanguage = localStorage.getItem("farmLanguage") || "en";

const translations = {

    en: {
        home: "Home",
        products: "Explore Products",
        cart: "View Cart",
        search: "Search Crop",
        location: "Farm Location",
        price: "Maximum Price",
        sort: "Sort By",
        low: "Price: Low to High",
        high: "Price: High to Low",
        details: "View Details",
        available: "Available",
        noProducts: "No matching products found!",
        heading: "Connecting Farmers Directly with Consumers",

        cartHeading: "Your Shopping Cart",
        total: "Total Amount",
        checkout: "Proceed to Checkout",
        continue: "Continue Shopping",

        checkoutHeading: "Checkout",
        deliveryDetails: "Delivery Details",
        customerName: "Full Name",
        phone: "Phone Number",
        address: "Delivery Address",
        city: "City",
        pincode: "PIN Code",
        payment: "Payment Method",
        placeOrder: "Place Order",
        orderSummary: "Order Summary"
    },

    ta: {
        home: "முகப்பு",
        products: "பொருட்களைப் பாருங்கள்",
        cart: "கூடை",
        search: "பயிரைத் தேடுங்கள்",
        location: "பண்ணை இடம்",
        price: "அதிகபட்ச விலை",
        sort: "வரிசைப்படுத்து",
        low: "குறைந்த விலையிலிருந்து அதிக விலை",
        high: "அதிக விலையிலிருந்து குறைந்த விலை",
        details: "விவரங்களைப் பார்க்க",
        available: "கையிருப்பு",
        noProducts: "பொருத்தமான பொருட்கள் இல்லை!",
        heading: "விவசாயிகளையும் நுகர்வோரையும் நேரடியாக இணைக்கிறது",

        cartHeading: "உங்கள் பொருட்கள் கூடை",
        total: "மொத்தத் தொகை",
        checkout: "பணம் செலுத்தத் தொடரவும்",
        continue: "தொடர்ந்து பொருட்களைப் பார்க்க",

        checkoutHeading: "ஆர்டர் விவரங்கள்",
        deliveryDetails: "விநியோக விவரங்கள்",
        customerName: "முழுப் பெயர்",
        phone: "தொலைபேசி எண்",
        address: "விநியோக முகவரி",
        city: "நகரம்",
        pincode: "அஞ்சல் குறியீடு",
        payment: "பணம் செலுத்தும் முறை",
        placeOrder: "ஆர்டர் செய்யவும்",
        orderSummary: "ஆர்டர் சுருக்கம்"
    }

};

// Change language
function changeLanguage(language) {

    if (!translations[language]) {
        return;
    }

    currentLanguage = language;

    localStorage.setItem("farmLanguage", language);

    applyLanguage();

    window.dispatchEvent(new Event("farmLanguageChanged"));

    if (typeof displayProducts === "function") {
        displayProducts();
    }

    if (typeof displayProductDetails === "function") {
        displayProductDetails();
    }

}

// Apply translations to HTML elements
function applyLanguage() {

    const elements = document.querySelectorAll("[data-translate]");

    elements.forEach(function(element) {

        const key = element.getAttribute("data-translate");

        if (translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }

    });

}

// Apply saved language on page load
document.addEventListener("DOMContentLoaded", function() {

    applyLanguage();

});
