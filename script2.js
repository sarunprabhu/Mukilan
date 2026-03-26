document.getElementById("loginForm").addEventListener("submit", function(e) {

    e.preventDefault(); // stop form refresh

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();
    let error = document.getElementById("error");

    // Default credentials (for demo)
    let validUser = "Sarun";
    let validPass = "3535";

    if (username === validUser && password === validPass) {
        alert("Login Successful!");
    } else {
        error.innerText = "Invalid Username or Password";
    }

});