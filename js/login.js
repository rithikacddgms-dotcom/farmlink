const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const role = document.getElementById("role").value;
    const mobile = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("loginMessage");

    message.textContent = "";

    if (!role || !mobile || !password) {
        message.textContent = "Please fill in all fields.";
        return;
    }

    const users = JSON.parse(localStorage.getItem("farmUsers")) || [];

    const userIndex = users.findIndex(function(item) {
        return item.mobile === mobile && item.role === role;
    });

    if (userIndex === -1) {
        message.textContent = "Account not found. Check your role and mobile number.";
        return;
    }

    const user = users[userIndex];

    let passwordIsValid = false;

    // New accounts use a salted password hash.
    if (user.passwordHash && user.passwordSalt) {
        passwordIsValid = await verifyPassword(
            password,
            user.passwordSalt,
            user.passwordHash
        );
    }
    // Support older demo accounts and upgrade them after successful login.
    else if (user.password) {
        passwordIsValid = user.password === password;

        if (passwordIsValid) {
            const credentials = await createPasswordCredentials(password);

            user.passwordSalt = credentials.passwordSalt;
            user.passwordHash = credentials.passwordHash;
            delete user.password;

            users[userIndex] = user;
            localStorage.setItem("farmUsers", JSON.stringify(users));
        }
    }

    if (!passwordIsValid) {
        message.textContent = "Incorrect password or password details are unavailable.";
        return;
    }

    localStorage.setItem("currentUser", JSON.stringify({
        id: user.id,
        name: user.name,
        mobile: user.mobile,
        role: user.role
    }));

    alert("Login successful!");

    if (role === "customer") {
        window.location.href = "products.html";
    } else if (role === "farmer") {
        window.location.href = "farmer-dashboard.html";
    } else if (role === "delivery") {
        window.location.href = "delivery-dashboard.html";
    }

});
