
// Function for Explore Event button

function showMessage() {
    alert("Welcome to The Grand Fest! Get ready for an amazing experience.");
}

// Registration Form

document.getElementById("registrationForm").addEventListener("submit", function (event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Please fill in all the fields.");
    } else {
        alert("Thank you, " + name + "! Your registration is successful.");
        document.getElementById("registrationForm").reset();
    }

});
