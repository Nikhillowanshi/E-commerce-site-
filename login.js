function loginUser() {
    const username = document.getElementById("log-username").value.trim();
    const password = document.getElementById("log-password").value.trim();

    // All registered users
    const savedUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Find correct user
    const foundUser = savedUsers.find(user =>
        user.username === username && user.password === password
    );

    if (!foundUser) {
        alert("Wrong username or password!");
        return;
    }

    // Save logged user
    localStorage.setItem("loggedUser", JSON.stringify(foundUser));

    alert("Login Successful!");
    window.location.href = "index.html";
}
