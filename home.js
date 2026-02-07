document.addEventListener("DOMContentLoaded", function () {
    // Login Validation
    document.querySelector(".login-btn").addEventListener("click", function (event) {
        const email = document.querySelector(".login-box input[type='email']").value.trim();
        const password = document.querySelector(".login-box input[type='password']").value.trim();

        if (email === "" || password === "") {
            event.preventDefault();
            alert("Please enter both email and password.");
        }
    });

    // Search Bar Alert
    document.querySelector(".search-btn").addEventListener("click", function (event) {
        const searchQuery = document.querySelector(".search-input").value.trim();
        if (searchQuery === "") {
            event.preventDefault();
            alert("Please enter a search term.");
        } else {
            alert("Searching for: " + searchQuery);
        }
    });
});
