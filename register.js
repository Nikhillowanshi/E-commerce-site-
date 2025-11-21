function registerUser() {

    const username = document.getElementById("reg-username").value;
    const password = document.getElementById("reg-password").value;
    const gender = document.getElementById("reg-gender").value;


    // 1. Purane users nikaal lo (array me)
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // 2. Naya user object
    let newUser = {
        id: Date.now(),
        username,
        password,
        gender
    };

    // 3. Push in users array
    users.push(newUser);

    // 4. Save back to localStorage
    localStorage.setItem("users", JSON.stringify(users));

    window.location.href = "login.html";

    console.log("User registered:", newUser);
}
