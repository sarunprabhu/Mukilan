document.getElementById("myForm").addEventListener("submit", function(e) {

    let valid = true;

    // Get values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let age = document.getElementById("age").value.trim();

    // Error elements
    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let ageError = document.getElementById("ageError");

    // Clear previous errors
    nameError.innerText = "";
    emailError.innerText = "";
    ageError.innerText = "";

    // Name validation
    if (name === "") {
        nameError.innerText = "Name is required";
        valid = false;
    }

    // Email validation
    if (email === "") {
        emailError.innerText = "Email is required";
        valid = false;
    } else if (!email.includes("@")) {
        emailError.innerText = "Enter valid email";
        valid = false;
    }

    // Age validation
    if (age === "") {
        ageError.innerText = "Age is required";
        valid = false;
    } else if (age < 18) {
        ageError.innerText = "Age must be 18+";
        valid = false;
    }

    // Prevent form submit if invalid
    if (!valid) {
        e.preventDefault();
    }
});