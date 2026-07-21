const form = document.getElementById("registrationForm");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const department = document.getElementById("department").value;
    const gender = document.querySelector('input[name="gender"]:checked');

    // Validation
    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    if (!email.includes("@")) {
        alert("Please enter a valid email address.");
        return;
    }

    if (mobile.length !== 10 || isNaN(mobile)) {
        alert("Mobile number must be exactly 10 digits.");
        return;
    }

    if (department === "") {
        alert("Please select your department.");
        return;
    }

    if (!gender) {
        alert("Please select your gender.");
        return;
    }

    // Success message
    alert("Registration Successful!");

    // Clear the form
    form.reset();
});