document.querySelector(".login-btn").addEventListener("click", function () {
    const email = document.querySelector('input[type="email"]').value;
    const password = document.querySelector('input[type="password"]').value;

    if (email === "" || password === "") {
        alert("Please fill in all fields.");
    } else {
        alert("Login Successful!");
    }
});