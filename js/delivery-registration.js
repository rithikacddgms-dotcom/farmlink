const deliveryForm = document.getElementById("deliveryForm");

deliveryForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = document.getElementById("fullname").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    const users = JSON.parse(localStorage.getItem("farmUsers")) || [];

    const existingUser = users.find(function(user) {
        return user.mobile === mobile;
    });

    if (existingUser) {
        alert("This mobile number is already registered!");
        return;
    }

    const credentials = await createPasswordCredentials(password);

    const deliveryPerson = {
        id: Date.now().toString(),
        name: name,
        mobile: mobile,
        email: email,
        passwordSalt: credentials.passwordSalt,
        passwordHash: credentials.passwordHash,
        dob: document.getElementById("dob").value,
        address: document.getElementById("address").value.trim(),
        district: document.getElementById("district").value,
        vehicle: document.getElementById("vehicle").value,
        license: document.getElementById("license").value.trim(),
        area: document.getElementById("area").value.trim(),
        role: "delivery",
        status: "Active"
    };

    users.push(deliveryPerson);

    localStorage.setItem("farmUsers", JSON.stringify(users));

    alert("Delivery registration successful! Please login.");

    deliveryForm.reset();

    window.location.href = "login.html";

});
